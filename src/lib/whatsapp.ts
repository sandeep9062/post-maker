/**
 * WhatsApp Business Cloud API client.
 *
 * Sends branded post images + captions directly to a user's WhatsApp number
 * via the Meta WhatsApp Business Cloud API.
 *
 * Three delivery modes (checked in order):
 * 1. WhatsApp Cloud API — if WHATSAPP_ACCESS_TOKEN + WHATSAPP_PHONE_NUMBER_ID are set
 * 2. Delivery webhook    — if DELIVERY_WEBHOOK_URL is set (posts payload to external service)
 * 3. Console (dev)       — logs the message to stdout
 *
 * Required env vars for direct WhatsApp sending:
 *   WHATSAPP_ACCESS_TOKEN      — Meta access token
 *   WHATSAPP_PHONE_NUMBER_ID   — WhatsApp Business phone number ID
 *   WHATSAPP_API_VERSION       — Optional, defaults to "v18.0"
 */

import { readFile } from "fs/promises";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface WhatsAppMessagePayload {
  /** Recipient phone number in international format (e.g. +91 98765 43210) */
  to: string;
  /** Public HTTPS URL or file:// path to the image */
  imageUrl: string;
  /** Caption text to send with the image */
  caption: string;
  /** Optional post/business name for logging */
  postTitle?: string;
}

export interface WhatsAppSendResult {
  sent: boolean;
  method: "whatsapp" | "webhook" | "console";
  messageId?: string;
  error?: string;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/**
 * Sanitize a phone number to the format WhatsApp expects:
 * digits only, no +, spaces, dashes, or parentheses.
 * e.g. "+91 98765 43210" → "919876543210"
 */
function sanitizePhoneNumber(phone: string): string {
  return phone.replace(/[\+\s\-\(\)]/g, "");
}

/** Check if a URL is publicly accessible (http/https). */
function isPublicUrl(url: string): boolean {
  return url.startsWith("http://") || url.startsWith("https://");
}

/** Convert a file:// URL to a filesystem path. */
function fileUrlToPath(fileUrl: string): string {
  return fileUrl.replace(/^file:\/\//, "");
}

/**
 * Get the WhatsApp API base URL using the configured API version.
 */
function getApiBaseUrl(): string {
  const version = process.env.WHATSAPP_API_VERSION ?? "v18.0";
  return `https://graph.facebook.com/${version}`;
}

// ---------------------------------------------------------------------------
// Media upload (for local/non-public images)
// ---------------------------------------------------------------------------

/**
 * Upload an image buffer to WhatsApp's media endpoint.
 * Returns the media ID that can be used to send messages.
 */
async function uploadMedia(buffer: Buffer, filename: string): Promise<string> {
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN;
  const apiBase = getApiBaseUrl();

  const formData = new FormData();
  formData.append("messaging_product", "whatsapp");
  formData.append("type", "image");
  // Convert Buffer to Uint8Array for Blob compatibility
  formData.append("file", new Blob([new Uint8Array(buffer)], { type: "image/png" }), filename);

  const response = await fetch(`${apiBase}/${phoneNumberId}/media`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    body: formData,
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => "");
    throw new Error(`WhatsApp media upload failed: ${response.status} — ${errorText}`);
  }

  const data = await response.json();
  if (!data.id) {
    throw new Error("WhatsApp media upload succeeded but no media ID returned");
  }
  return data.id as string;
}

// ---------------------------------------------------------------------------
// Core send function
// ---------------------------------------------------------------------------

/**
 * Send a WhatsApp message with an image + caption to a recipient.
 *
 * Uses the WhatsApp Business Cloud API if credentials are configured.
 * Falls back to the DELIVERY_WEBHOOK_URL if set.
 * Otherwise logs to console (development mode).
 */
export async function sendWhatsAppMessage(
  payload: WhatsAppMessagePayload,
): Promise<WhatsAppSendResult> {
  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const webhookUrl = process.env.DELIVERY_WEBHOOK_URL;

  const to = sanitizePhoneNumber(payload.to);

  if (!to) {
    return {
      sent: false,
      method: "whatsapp",
      error: "No WhatsApp number provided",
    };
  }

  // -----------------------------------------------------------------------
  // Mode 1: WhatsApp Business Cloud API (direct sending)
  // -----------------------------------------------------------------------
  if (accessToken && phoneNumberId) {
    try {
      let imagePayload: { link?: string; id?: string };

      if (isPublicUrl(payload.imageUrl)) {
        // Public URL — use directly
        imagePayload = { link: payload.imageUrl };
      } else {
        // Local file — upload to WhatsApp media endpoint first
        let buffer: Buffer;
        if (payload.imageUrl.startsWith("file://")) {
          const filePath = fileUrlToPath(payload.imageUrl);
          buffer = await readFile(filePath);
        } else {
          // Assume it's a filesystem path
          buffer = await readFile(payload.imageUrl);
        }
        const mediaId = await uploadMedia(buffer, "post.png");
        imagePayload = { id: mediaId };
      }

      const apiBase = getApiBaseUrl();
      const response = await fetch(`${apiBase}/${phoneNumberId}/messages`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          to,
          type: "image",
          image: {
            ...imagePayload,
            caption: payload.caption,
          },
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const errorMsg =
          (errorData as { error?: { message?: string } }).error?.message ??
          `HTTP ${response.status}`;
        throw new Error(`WhatsApp API error: ${errorMsg}`);
      }

      const data = await response.json();
      const messageId = data.messages?.[0]?.id;

      console.log(`[whatsapp] ✅ Message sent to ${to}${messageId ? ` (ID: ${messageId})` : ""}`);

      return {
        sent: true,
        method: "whatsapp",
        messageId,
      };
    } catch (error) {
      console.error("[whatsapp] Send failed:", error);
      return {
        sent: false,
        method: "whatsapp",
        error: error instanceof Error ? error.message : "Unknown error",
      };
    }
  }

  // -----------------------------------------------------------------------
  // Mode 2: Delivery webhook (external service handles WhatsApp sending)
  // -----------------------------------------------------------------------
  if (webhookUrl) {
    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event: "post.delivery",
          timestamp: new Date().toISOString(),
          to,
          imageUrl: payload.imageUrl,
          caption: payload.caption,
          postTitle: payload.postTitle,
        }),
      });

      if (!response.ok) {
        throw new Error(`Webhook returned ${response.status}`);
      }

      console.log(`[whatsapp] ✅ Delivery payload sent to webhook for ${to}`);
      return { sent: true, method: "webhook" };
    } catch (error) {
      console.error("[whatsapp] Webhook failed:", error);
      return {
        sent: false,
        method: "webhook",
        error: error instanceof Error ? error.message : "Unknown error",
      };
    }
  }

  // -----------------------------------------------------------------------
  // Mode 3: Console (development mode)
  // -----------------------------------------------------------------------
  console.log("─────────────────────────────────────────────");
  console.log(
    "📱 WHATSAPP (dev mode — set WHATSAPP_ACCESS_TOKEN + WHATSAPP_PHONE_NUMBER_ID for production)",
  );
  console.log(`   To: ${to}`);
  console.log(`   Image: ${payload.imageUrl}`);
  console.log(
    `   Caption: ${payload.caption.slice(0, 120)}${payload.caption.length > 120 ? "..." : ""}`,
  );
  if (payload.postTitle) {
    console.log(`   Post: ${payload.postTitle}`);
  }
  console.log("─────────────────────────────────────────────");

  return { sent: true, method: "console" };
}

/**
 * Check if WhatsApp direct sending is configured.
 */
export function isWhatsAppConfigured(): boolean {
  return !!(process.env.WHATSAPP_ACCESS_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID);
}
