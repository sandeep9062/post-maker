/**
 * Email sending utility.
 *
 * Supports two modes:
 * 1. If EMAIL_WEBHOOK_URL is set, POSTs the email payload to that URL
 *    (e.g. a Resend/Postmark/SendGrid webhook, or a custom integration).
 * 2. Otherwise, logs the email to the console (development mode).
 *
 * To enable real email delivery in production, set EMAIL_WEBHOOK_URL to
 * a service that accepts { to, subject, html } and sends the email.
 */

export interface EmailPayload {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

export async function sendEmail(payload: EmailPayload): Promise<{ sent: boolean; method: string }> {
  const webhookUrl = process.env.EMAIL_WEBHOOK_URL;

  if (webhookUrl) {
    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        console.error(`[email] Webhook returned ${response.status}`);
        return { sent: false, method: "webhook" };
      }

      return { sent: true, method: "webhook" };
    } catch (error) {
      console.error("[email] Webhook failed:", error);
      return { sent: false, method: "webhook" };
    }
  }

  // Development mode: log the email
  console.log("─────────────────────────────────────────────");
  console.log("📧 EMAIL (dev mode — set EMAIL_WEBHOOK_URL for production)");
  console.log(`   To: ${payload.to}`);
  console.log(`   Subject: ${payload.subject}`);
  console.log(`   Body: ${payload.text ?? payload.html.slice(0, 200)}`);
  console.log("─────────────────────────────────────────────");

  return { sent: true, method: "console" };
}
