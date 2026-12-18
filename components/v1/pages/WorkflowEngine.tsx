import PageShell from "@/components/v1/PageShell";
import Hero from "@/components/v1/sections/WorkflowEngine/Hero";
import Serving from "@/components/v1/sections/WorkflowEngine/Serving";
import StartWithOne from "@/components/v1/sections/WorkflowEngine/StartWithOne";
import StepsRetriesWaits from "@/components/v1/sections/WorkflowEngine/StepsRetriesWaits";
import Tenancy from "@/components/v1/sections/WorkflowEngine/Tenancy";
import VsQueue from "@/components/v1/sections/WorkflowEngine/VsQueue";
import WhatItIs from "@/components/v1/sections/WorkflowEngine/WhatItIs";
import WorkflowKit from "@/components/v1/sections/WorkflowEngine/WorkflowKit";

export default function WorkflowEngine() {
  return (
    <PageShell>
      <div className="overflow-x-clip">
        <Hero />
        <WhatItIs />
        <VsQueue />
        <StepsRetriesWaits />
        <Serving />
        <Tenancy />
        <WorkflowKit />
        <StartWithOne />
      </div>
    </PageShell>
  );
}
