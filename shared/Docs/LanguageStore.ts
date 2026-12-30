import create from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type SDKLanguage = "typescript" | "python" | "go";

const tsVersions = ["v3", "v4"] as const;
export type TSVersion = typeof tsVersions[number];
function isTSVersion(version: string): version is TSVersion {
  return tsVersions.includes(version as TSVersion);
}

// Source of truth is TS_STABLE_VERSION in next.config.mjs, exposed here
// via NEXT_PUBLIC_TS_STABLE so both build rewrites and client code agree.
const tsStableEnvVar = process.env.NEXT_PUBLIC_TS_STABLE ?? "v4";
if (!isTSVersion(tsStableEnvVar)) {
  throw new Error(`Invalid NEXT_PUBLIC_TS_STABLE env var: ${tsStableEnvVar}`);
}
export const TS_STABLE = tsStableEnvVar;

// Sentinel value for pages that are not specific to any SDK language or version.
// Used in both meta tags (for Algolia indexing) and search filters (for querying).
export const SDK_ALL = "all";

export const SDK_LANGUAGES: {
  id: SDKLanguage;
  title: string;
  shortTitle: string;
}[] = [
  { id: "typescript", title: "TypeScript", shortTitle: "TS" },
  { id: "python", title: "Python", shortTitle: "Py" },
  { id: "go", title: "Go", shortTitle: "Go" },
];

export const TS_VERSIONS: { id: TSVersion; title: string }[] = [
  { id: "v4", title: "Version 4" },
  { id: "v3", title: "Version 3" },
];

// Map SDK titles in navigation to language IDs
export const SDK_TITLE_TO_LANGUAGE: Record<string, SDKLanguage> = {
  "TypeScript SDK v3": "typescript",
  "TypeScript SDK v4": "typescript",
  "Python SDK": "python",
  "Go SDK": "go",
};

// Map language IDs to their reference home pages.
// TypeScript targets the concrete generated SSG route instead of the versionless
// rewrite so Pages Router client transitions fetch a real `_next/data` JSON
// payload on Vercel.
export const SDK_HOME_PAGES: Record<SDKLanguage, string> = {
  typescript: `/docs/reference/typescript/${TS_STABLE}/intro`,
  python: "/docs/reference/python",
  go: "/docs/reference/go",
};

interface LanguageState {
  language: SDKLanguage;
  setLanguage: (lang: SDKLanguage) => void;
  tsVersion: TSVersion;
  setTsVersion: (version: TSVersion) => void;
}

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set) => ({
      language: "typescript",
      setLanguage: (language) => set({ language }),
      tsVersion: TS_STABLE,
      setTsVersion: (tsVersion) => set({ tsVersion }),
    }),
    {
      name: "inngest-docs-language",
      storage: createJSONStorage(() => window.localStorage),
    }
  )
);

// A language shown on the current page only, without changing the saved
// language: set when a link points to a heading in another language's hidden
// LanguageSection (see LanguageSelector in Code.tsx). Not persisted.
export const usePageLanguageStore = create<{
  language: SDKLanguage | null;
  setLanguage: (lang: SDKLanguage | null) => void;
}>()((set) => ({
  language: null,
  setLanguage: (language) => set({ language }),
}));

/**
 * Check if a given URL path belongs to a specific SDK
 */
export function getLanguageFromPath(path: string): SDKLanguage | null {
  if (path.startsWith("/docs/reference/python")) return "python";
  if (path.startsWith("/docs/reference/go")) return "go";
  if (path.startsWith("/docs/reference/typescript/intro")) return "typescript";
  // Some TypeScript reference pages aren't under /typescript
  if (path.startsWith("/docs/reference/")) return "typescript";
  return null;
}

/**
 * Check if a path is in the Reference section
 */
export function isReferencePath(path: string): boolean {
  return path.startsWith("/docs/reference");
}

/**
 * Strip the stable TS version prefix from a `router.pathname` so it matches the
 * versionless hrefs used in the nav. Rewrites cause `router.pathname` to
 * contain the versioned path (e.g. /typescript/v3/intro) while nav links use
 * versionless paths (e.g. /typescript/intro).
 */
export function normalizeTsReferencePath(path: string): string {
  return path.replace(`/typescript/${TS_STABLE}/`, "/typescript/");
}

/**
 * Detect SDK version from a URL path
 */
export function getSdkVersionFromPath(path: string): TSVersion | null {
  if (path.includes("/typescript/v4/") || path.endsWith("/typescript/v4")) {
    return "v4";
  }
  if (path.includes("/typescript/v3/") || path.endsWith("/typescript/v3")) {
    return "v3";
  }

  // Versionless TypeScript reference paths are the stable version (a
  // rewrite in next.config.mjs serves them from the stable version's pages)
  if (/^\/docs\/reference\/typescript\/(?!v\d+(\/|$))/.test(path)) {
    return TS_STABLE;
  }
  return null;
}
