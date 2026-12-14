import { serve } from "inngest/next";
import { inngest } from "@/inngest/client";
import { dailyPostGenerator } from "@/inngest/functions/daily-post-generator";

// Export the Inngest serve handler for all HTTP methods (GET, POST, PUT, etc.)
export const { GET, POST, PUT } = serve({
  client: inngest,
  functions: [dailyPostGenerator],
});
