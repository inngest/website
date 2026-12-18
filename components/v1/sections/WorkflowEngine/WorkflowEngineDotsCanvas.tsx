"use client";

import StippleCanvas, {
  type StippleCanvasProps,
} from "@/components/v1/StippleCanvas";

// Workflow-engine hero — the durable-execution swirl, framed so the
// vortex sits in the lower right instead of the durable-execution
// page's upper-left tilt. Static: a structured field, so ambient
// drift would shimmer the arcs.

type Props = Pick<StippleCanvasProps, "className" | "style" | "onReady">;

export default function WorkflowEngineDotsCanvas(props: Props) {
  return (
    <StippleCanvas
      {...props}
      manifestInlineId="wf-engine-dots-data"
      manifestSrc="/assets/v1/durable-execution-hero/dots.json"
      fit="cover"
      ambientAmpPx={0}
      craterStrengthPx={0}
      rotateDeg={-22}
      zoom={1.2}
    />
  );
}
