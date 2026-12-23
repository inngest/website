import {
  renderTokens,
  tokenizeCode,
} from "@/components/v1/sections/shared/codeHighlight";

const CODE = `import { inngest } from "./client";

export const processOrder = inngest.createFunction(
  { id: "process-order", triggers: { event: "shop/order.placed" } },
  async ({ event, step }) => {
    const order = await step.run("load-order", () =>
      loadOrder(event.data.orderId)
    );
    await step.run("charge-card", () => chargeCard(order));
    await step.run("send-receipt", () => sendReceipt(order));
  }
);`;

export default function CodeSample() {
  const lines = CODE.split("\n");

  return (
    <figure className="overflow-hidden rounded-md border border-v1-frost/20 bg-[#0d0d0d]">
      <figcaption className="flex items-center gap-2 border-b border-v1-frost/10 px-4 py-3">
        <span className="h-2 w-2 rounded-full bg-v1-accent-green" />
        <span className="font-mono text-[12px] text-v1-frost/60">
          process-order.ts
        </span>
      </figcaption>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-[1.7] text-v1-frost sm:p-6 sm:text-[14px]">
        <code>
          {lines.map((line, i) => (
            <span key={i} className="block">
              {line.length === 0 ? "\u00a0" : renderTokens(tokenizeCode(line))}
            </span>
          ))}
        </code>
      </pre>
    </figure>
  );
}
