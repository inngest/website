# fmt: off
from .stubs import (
    create_workspace,
    inngest_client,
    lookup_company,
    send_onboarding_email,
)

# !snippet:start
import inngest

@inngest_client.create_function(
    fn_id="personalize-onboarding",
    trigger=inngest.TriggerEvent(event="app/user.signed_up"),
)
async def onboarding(ctx: inngest.Context) -> None:
    user_id = ctx.event.data["userId"]
    email = ctx.event.data["email"]

    workspace, company = await ctx.group.parallel(
        (
            lambda: ctx.step.run("create-workspace", create_workspace, user_id),
            lambda: ctx.step.run("lookup-company", lookup_company, email),
        )
    )

    await ctx.step.run(
        "send-onboarding-email", send_onboarding_email, email, workspace, company
    )
# !snippet:end
# fmt: on
