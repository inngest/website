import { initBotId } from "botid/client/core";

// Vercel BotID: attaches a token to requests on these paths so the
// routes can reject bots with checkBotId() (see app/api/12-days/shared.ts).
// Every path checked on the server must be listed here.
initBotId({
  protect: [
    // 12 Days of Workflows forms: signup, raffle, livestream, build-a-thon.
    { path: "/api/12-days/*", method: "POST" },
  ],
});
