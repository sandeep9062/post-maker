import { Inngest } from "inngest";

export const inngest = new Inngest({
  id: "postmark-deliveries",
  name: "Postmark Deliveries",
  eventKey: process.env.INNGEST_EVENT_KEY,
});
