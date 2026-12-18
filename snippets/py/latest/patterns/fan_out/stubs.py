import dataclasses

import inngest

inngest_client = inngest.Inngest(app_id="my-app")


@dataclasses.dataclass
class User:
    id: str
    email: str


async def send_welcome_email(email: str) -> None:
    pass


async def create_trial(user_id: str) -> None:
    pass


async def create_workspace(user_id: object) -> str:
    return "workspace"


async def lookup_company(email: object) -> str:
    return "company"


async def send_onboarding_email(
    email: object, workspace: object, company: object
) -> None:
    return None
