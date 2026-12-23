import Image from "next/image";
import Logo from "@/components/v1/Logo";

const INNGEST_SDKS = [
  {
    name: "TypeScript",
    note: "New features first",
    src: "/assets/homepage/outline-logos/typescript.svg",
  },
  {
    name: "Python",
    note: "Official SDK",
    src: "/assets/homepage/outline-logos/python.svg",
  },
  {
    name: "Go",
    note: "Official SDK",
    src: "/assets/ui-assets/source-logos/go-white.svg",
  },
] as const;

export default function SdkVisual() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <article className="flex flex-col gap-6 border-2 border-v1-frost p-6 sm:p-8">
        <p className="text-v1-heading-sm flex items-center gap-2 text-v1-frost">
          <Logo logomarkOnly width={22} className="text-v1-accent-green" />
          Inngest
        </p>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {INNGEST_SDKS.map((sdk) => (
            <li
              key={sdk.name}
              className="flex flex-col gap-3 rounded-md border border-v1-frost/25 px-4 py-4"
            >
              <Image
                src={sdk.src}
                alt=""
                width={28}
                height={28}
                className="h-7 w-7 object-contain"
              />
              <div>
                <p className="font-mono text-[13px] text-v1-frost">
                  {sdk.name}
                </p>
                <p className="text-v1-body-sm text-v1-frost/55">{sdk.note}</p>
              </div>
            </li>
          ))}
        </ul>
      </article>

      <article className="flex flex-col gap-6 border-2 border-v1-frost p-6 sm:p-8">
        <p className="text-v1-heading-sm text-v1-frost">Trigger.dev</p>
        <div className="flex flex-1 flex-col justify-center gap-3 rounded-md border border-v1-frost/25 px-4 py-4">
          <Image
            src="/assets/homepage/outline-logos/typescript.svg"
            alt=""
            width={28}
            height={28}
            className="h-7 w-7 object-contain"
          />
          <div>
            <p className="font-mono text-[13px] text-v1-frost">TypeScript</p>
            <p className="text-v1-body-sm text-v1-frost/55">
              Tasks are written in TypeScript
            </p>
          </div>
        </div>
      </article>
    </div>
  );
}
