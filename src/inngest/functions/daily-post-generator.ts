import { inngest } from "@/inngest/client";
import { prisma } from "@/lib/prisma";
import { generateBrandedBanner } from "@/lib/image-engine";
import { generateFestiveCaption } from "@/lib/ai-caption";
import { uploadPostImage } from "@/lib/storage";
import { sendWhatsAppMessage } from "@/lib/whatsapp";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface DeliveryPayload {
  postId: string;
  userId: string;
  brandId: string;
  eventId: string;
  imageUrl: string;
  caption: string;
  whatsappNumber?: string | null;
  businessName?: string;
}

// ---------------------------------------------------------------------------
// Daily cron: runs at 00:00 UTC every day
// ---------------------------------------------------------------------------

export const dailyPostGenerator = inngest.createFunction(
  {
    id: "daily-post-generator",
    name: "Daily Post Generator",
    retries: 3,
    triggers: [{ cron: "0 0 * * *" }],
  },
  async ({ step }) => {
    // -----------------------------------------------------------------------
    // Step 1: Find events occurring within the next 3 days
    // -----------------------------------------------------------------------
    const events = await step.run("fetch-upcoming-events", async () => {
      const now = new Date();
      const threeDaysLater = new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000);

      return prisma.event.findMany({
        where: {
          date: {
            gte: now,
            lte: threeDaysLater,
          },
          backgroundTemplateUrl: { not: null },
        },
      });
    });

    if (events.length === 0) {
      return { message: "No upcoming events in the next 3 days.", eventsProcessed: 0 };
    }

    // -----------------------------------------------------------------------
    // Step 2: Find active brands from subscribed users (with delivery settings)
    // -----------------------------------------------------------------------
    const brands = await step.run("fetch-active-brands", async () => {
      return prisma.brand.findMany({
        where: {
          user: {
            subscriptionTier: { not: "FREE" },
          },
          logoUrl: { not: null },
        },
        include: {
          user: {
            select: {
              id: true,
              email: true,
              name: true,
              deliverySettings: true,
            },
          },
        },
      });
    });

    if (brands.length === 0) {
      return { message: "No active brands found for subscribed users.", eventsProcessed: 0 };
    }

    // -----------------------------------------------------------------------
    // Step 3: For each brand & event pair, generate the post
    // -----------------------------------------------------------------------
    const results: { success: boolean; brandId: string; eventId: string; error?: string }[] = [];
    const deliveries: DeliveryPayload[] = [];

    for (const brand of brands) {
      for (const event of events) {
        try {
          const banner = await generateBrandedBanner({
            backgroundUrl: event.backgroundTemplateUrl!,
            logoUrl: brand.logoUrl!,
            businessName: brand.businessName,
            primaryColor: brand.primaryColor,
            contactInfo: brand.phone ?? brand.website ?? undefined,
          });

          const { url: imageUrl } = await uploadPostImage(
            banner.buffer,
            brand.user.id,
            brand.id,
            event.id,
          );

          const caption = await generateFestiveCaption({
            businessName: brand.businessName,
            industry: brand.industry ?? "local business",
            eventName: event.name,
          });

          const post = await prisma.generatedPost.create({
            data: {
              userId: brand.user.id,
              brandId: brand.id,
              eventId: event.id,
              imageUrl,
              caption,
              status: "RENDERED",
            },
          });

          deliveries.push({
            postId: post.id,
            userId: brand.user.id,
            brandId: brand.id,
            eventId: event.id,
            imageUrl,
            caption,
            whatsappNumber: brand.user.deliverySettings?.whatsappNumber,
            businessName: brand.businessName,
          });

          results.push({ success: true, brandId: brand.id, eventId: event.id });
        } catch (error) {
          const message = error instanceof Error ? error.message : "Unknown error";
          console.error(
            `[daily-post-generator] Failed for brand=${brand.id} event=${event.id}: ${message}`,
          );
          results.push({ success: false, brandId: brand.id, eventId: event.id, error: message });
        }
      }
    }

    // -----------------------------------------------------------------------
    // Step 4: Deliver posts via WhatsApp (or webhook/console fallback)
    // -----------------------------------------------------------------------
    if (deliveries.length > 0) {
      await step.run("deliver-posts-via-whatsapp", async () => {
        let deliveredCount = 0;
        let failedCount = 0;

        for (const delivery of deliveries) {
          // Skip if no WhatsApp number and no webhook configured
          if (!delivery.whatsappNumber && !process.env.DELIVERY_WEBHOOK_URL) {
            console.log(
              `[daily-post-generator] Skipping delivery ${delivery.postId} — no WhatsApp number or webhook configured`,
            );
            continue;
          }

          const result = await sendWhatsAppMessage({
            to: delivery.whatsappNumber ?? "",
            imageUrl: delivery.imageUrl,
            caption: delivery.caption ?? "",
            postTitle: delivery.businessName,
          });

          if (result.sent) {
            // Update post status to DELIVERED
            await prisma.generatedPost.update({
              where: { id: delivery.postId },
              data: {
                status: "DELIVERED",
                deliveredAt: new Date(),
              },
            });
            deliveredCount++;
          } else {
            console.error(
              `[daily-post-generator] Delivery failed for post ${delivery.postId}: ${result.error}`,
            );
            failedCount++;
          }
        }

        console.log(
          `[daily-post-generator] Delivery complete: ${deliveredCount} delivered, ${failedCount} failed`,
        );

        return { deliveredCount, failedCount };
      });
    }

    return {
      message: `Processed ${results.length} brand-event pairs.`,
      eventsProcessed: results.length,
      successful: results.filter((r) => r.success).length,
      failed: results.filter((r) => !r.success).length,
    };
  },
);
