/** instrumentation-client - Starts Vercel BotID, which proves to /api/contact that a real browser sent the message */

import { initBotId } from 'botid/client/core';
import { BOT_CHECK_LEVEL } from '@/lib/botCheck';

initBotId({
  protect: [
    // Why the trailing slash: the path must match the address the forms post to exactly
    { path: '/api/contact/', method: 'POST', advancedOptions: { checkLevel: BOT_CHECK_LEVEL } },
  ],
});
