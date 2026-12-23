import Logo from "@/components/v1/Logo";
import { cn } from "@/utils/v1/cn";

const ROW_BORDER = "rgba(124,124,124,0.4)";

export interface ComparisonRow {
  label: string;
  inngest: string;
  trigger: string;
  compute?: string;
}

export default function ComparisonTable({
  caption,
  labelHeader,
  rows,
  inngestHeader = "Inngest",
}: {
  caption: string;
  labelHeader: string;
  rows: ComparisonRow[];
  inngestHeader?: string;
}) {
  const showCompute = rows.some((row) => row.compute);

  return (
    <figure className="flex flex-col gap-4">
      <div className="-mx-6 overflow-x-auto sm:-mx-8 lg:mx-0 lg:overflow-visible">
        <table
          className={`w-full border-collapse px-6 text-left sm:px-8 lg:min-w-0 lg:px-0 ${
            showCompute ? "min-w-[980px]" : "min-w-[760px]"
          }`}
        >
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className="border-b border-v1-frost/40">
              <th
                scope="col"
                className="py-[26px] pl-[34px] pr-6 font-v1Label text-[16px] uppercase leading-none text-v1-frost lg:text-[18px]"
              >
                {labelHeader}
              </th>
              <th
                scope="col"
                className="px-6 py-[26px] font-v1Label text-[16px] uppercase leading-none text-v1-frost lg:text-[18px]"
              >
                <span className="flex items-center gap-2">
                  <Logo
                    logomarkOnly
                    width={26}
                    className="text-v1-accent-green"
                  />
                  {inngestHeader}
                </span>
              </th>
              {showCompute ? (
                <th
                  scope="col"
                  className="px-6 py-[26px] font-v1Label text-[16px] uppercase leading-none text-v1-frost lg:text-[18px]"
                >
                  <span className="flex items-center gap-2">
                    <Logo
                      logomarkOnly
                      width={26}
                      className="text-v1-accent-green"
                    />
                    Inngest compute
                  </span>
                </th>
              ) : null}
              <th
                scope="col"
                className="px-6 py-[26px] font-v1Label text-[16px] uppercase leading-none text-v1-frost/50 lg:text-[18px]"
              >
                Trigger.dev
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => {
              const isLast = i === rows.length - 1;
              return (
                <tr
                  key={row.label}
                  className={cn(
                    "border-b",
                    isLast ? "border-v1-frost/40" : undefined
                  )}
                  style={isLast ? undefined : { borderColor: ROW_BORDER }}
                >
                  <th
                    scope="row"
                    className="min-h-[90px] py-6 pl-[34px] pr-6 align-middle text-[15px] font-normal leading-[1.5] text-v1-frost lg:text-[16px]"
                  >
                    {row.label}
                  </th>
                  <td className="px-6 py-6 align-middle text-[15px] leading-[1.5] text-v1-frost lg:text-[16px]">
                    {row.inngest}
                  </td>
                  {showCompute ? (
                    <td className="px-6 py-6 align-middle text-[15px] leading-[1.5] text-v1-frost lg:text-[16px]">
                      {row.compute}
                    </td>
                  ) : null}
                  <td className="px-6 py-6 align-middle text-[15px] leading-[1.5] text-v1-frost/55 lg:text-[16px]">
                    {row.trigger}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <figcaption className="text-v1-body-sm text-v1-frost/60">
        {caption}
      </figcaption>
    </figure>
  );
}
