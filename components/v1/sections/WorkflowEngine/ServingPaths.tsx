import Image from "next/image";

const FRAMEWORKS = [
  {
    name: "Next.js",
    src: "/assets/brand-logos/next-js-white.svg",
  },
  {
    name: "Express",
    src: "/assets/brand-logos/express-js-white.svg",
  },
  {
    name: "Fastify",
    src: "/assets/brand-logos/fastify-white.svg",
  },
  { name: "NestJS" },
  { name: "Hono" },
] as const;

export default function ServingPaths() {
  return (
    <div className="flex flex-col gap-6">
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {FRAMEWORKS.map((framework) => (
          <li
            key={framework.name}
            className="flex min-h-[96px] flex-col items-center justify-center gap-3 rounded-md border border-v1-frost/25 px-4 py-4"
          >
            {"src" in framework && framework.src ? (
              <>
                <Image
                  src={framework.src}
                  alt=""
                  width={28}
                  height={28}
                  className="h-7 w-auto object-contain"
                />
                <span className="font-mono text-[13px] text-v1-frost">
                  {framework.name}
                </span>
              </>
            ) : (
              <span className="font-v1Heading text-[22px] leading-none text-v1-frost">
                {framework.name}
              </span>
            )}
          </li>
        ))}
      </ul>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <article className="flex flex-col gap-4 border-2 border-v1-frost p-6 sm:p-8">
          <p className="font-v1Label text-[13px] uppercase tracking-[0.04em] text-v1-accent-green">
            HTTP serve
          </p>
          <p className="text-v1-heading-sm text-v1-frost">
            From the app you already deploy
          </p>
          <ol className="flex flex-col gap-2">
            {[
              "Your Next.js, Express, Fastify, NestJS, or Hono app",
              "An /api/inngest endpoint on that same app",
              "Inngest calls each step over HTTP",
            ].map((item, i) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-md border border-v1-frost/20 px-3 py-2.5"
              >
                <span className="font-mono text-[12px] text-v1-frost/50">
                  0{i + 1}
                </span>
                <span className="text-v1-body-sm text-v1-frost">{item}</span>
              </li>
            ))}
          </ol>
        </article>

        <article className="flex flex-col gap-4 border-2 border-v1-frost p-6 sm:p-8">
          <p className="font-v1Label text-[13px] uppercase tracking-[0.04em] text-v1-accent-green">
            Connect worker
          </p>
          <p className="text-v1-heading-sm text-v1-frost">
            On a container host
          </p>
          <ol className="flex flex-col gap-2">
            {[
              "The same TypeScript functions",
              "A Connect worker on Render, Fly.io, or Kubernetes",
              "An outbound connection, with no public serve URL",
            ].map((item, i) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-md border border-v1-frost/20 px-3 py-2.5"
              >
                <span className="font-mono text-[12px] text-v1-frost/50">
                  0{i + 1}
                </span>
                <span className="text-v1-body-sm text-v1-frost">{item}</span>
              </li>
            ))}
          </ol>
        </article>
      </div>
    </div>
  );
}
