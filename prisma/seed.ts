import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL is not set.");
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

// ---------------------------------------------------------------------------
// Festival / event data for India (2025–2026)
// ---------------------------------------------------------------------------

interface SeedEvent {
  name: string;
  date: string; // ISO date
  region: string;
  category: "FESTIVAL" | "NATIONAL_DAY" | "PROMO";
}

const events: SeedEvent[] = [
  // --- National Days ---
  { name: "Republic Day", date: "2026-01-26", region: "India", category: "NATIONAL_DAY" },
  { name: "Independence Day", date: "2026-08-15", region: "India", category: "NATIONAL_DAY" },
  { name: "Gandhi Jayanti", date: "2026-10-02", region: "India", category: "NATIONAL_DAY" },
  { name: "Children's Day", date: "2026-11-14", region: "India", category: "NATIONAL_DAY" },
  {
    name: "National Technology Day",
    date: "2026-05-11",
    region: "India",
    category: "NATIONAL_DAY",
  },

  // --- Festivals (2026) ---
  { name: "Makar Sankranti", date: "2026-01-14", region: "North India", category: "FESTIVAL" },
  { name: "Pongal", date: "2026-01-15", region: "Tamil Nadu", category: "FESTIVAL" },
  { name: "Vasant Panchami", date: "2026-01-23", region: "North India", category: "FESTIVAL" },
  { name: "Maha Shivaratri", date: "2026-02-15", region: "India", category: "FESTIVAL" },
  { name: "Holi", date: "2026-03-04", region: "India", category: "FESTIVAL" },
  { name: "Ramadan (Eid al-Fitr)", date: "2026-03-20", region: "India", category: "FESTIVAL" },
  { name: "Gudi Padwa", date: "2026-03-19", region: "Maharashtra", category: "FESTIVAL" },
  { name: "Ugadi", date: "2026-03-19", region: "Karnataka, AP, Telangana", category: "FESTIVAL" },
  { name: "Baisakhi", date: "2026-04-14", region: "Punjab", category: "FESTIVAL" },
  { name: "Buddha Purnima", date: "2026-05-01", region: "India", category: "FESTIVAL" },
  { name: "Rath Yatra", date: "2026-07-19", region: "Odisha", category: "FESTIVAL" },
  { name: "Raksha Bandhan", date: "2026-08-28", region: "India", category: "FESTIVAL" },
  { name: "Krishna Janmashtami", date: "2026-09-05", region: "India", category: "FESTIVAL" },
  { name: "Ganesh Chaturthi", date: "2026-09-15", region: "Maharashtra", category: "FESTIVAL" },
  { name: "Onam", date: "2026-08-25", region: "Kerala", category: "FESTIVAL" },
  { name: "Navratri", date: "2026-10-11", region: "India", category: "FESTIVAL" },
  { name: "Durga Puja", date: "2026-10-19", region: "West Bengal", category: "FESTIVAL" },
  { name: "Dussehra", date: "2026-10-20", region: "India", category: "FESTIVAL" },
  { name: "Diwali", date: "2026-11-08", region: "India", category: "FESTIVAL" },
  { name: "Govardhan Puja", date: "2026-11-09", region: "North India", category: "FESTIVAL" },
  { name: "Bhai Dooj", date: "2026-11-11", region: "India", category: "FESTIVAL" },
  { name: "Chhath Puja", date: "2026-11-15", region: "Bihar, UP", category: "FESTIVAL" },
  { name: "Eid-e-Milad", date: "2026-08-27", region: "India", category: "FESTIVAL" },

  // --- Promo / Global ---
  { name: "New Year", date: "2026-01-01", region: "Global", category: "PROMO" },
  { name: "Valentine's Day", date: "2026-02-14", region: "Global", category: "PROMO" },
  { name: "International Women's Day", date: "2026-03-08", region: "Global", category: "PROMO" },
  { name: "Mother's Day", date: "2026-05-10", region: "Global", category: "PROMO" },
  { name: "Father's Day", date: "2026-06-21", region: "Global", category: "PROMO" },
  { name: "World Environment Day", date: "2026-06-05", region: "Global", category: "PROMO" },
  { name: "Teacher's Day", date: "2026-09-05", region: "India", category: "PROMO" },
  { name: "World Tourism Day", date: "2026-09-27", region: "Global", category: "PROMO" },
  { name: "Halloween", date: "2026-10-31", region: "Global", category: "PROMO" },
  { name: "Black Friday", date: "2026-11-27", region: "Global", category: "PROMO" },
  { name: "Christmas", date: "2026-12-25", region: "Global", category: "PROMO" },
];

/**
 * Build a gradient background template URL. Since the product renders
 * background images via Satori (which needs a fetchable image URL), we
 * seed posts with a data-less marker and the image engine falls back to
 * a brand-colour gradient when no template URL is set.
 *
 * Backgrounds are styled through brand `primaryColor` in image-engine.
 */
function buildBackgroundUrl(category: string, name: string): string | null {
  // Use a public gradient placeholder service so the Satori pipeline can
  // always fetch a real image. (This avoids hard dependency on a CDN.)
  const seed = encodeURIComponent(`${category}-${name}`);
  return `https://picsum.photos/seed/${seed}/1080/1080`;
}

async function main() {
  console.log("🌱 Seeding festival calendar...");

  for (const e of events) {
    const date = new Date(`${e.date}T00:00:00Z`);
    const existing = await prisma.event.findFirst({
      where: { name: e.name, date },
    });

    if (!existing) {
      await prisma.event.create({
        data: {
          name: e.name,
          date,
          region: e.region,
          category: e.category,
          backgroundTemplateUrl: buildBackgroundUrl(e.category, e.name),
        },
      });
      console.log(`  + ${e.name} (${e.date})`);
    }
  }

  const count = await prisma.event.count();
  console.log(`✅ Seeding complete. ${count} events in calendar.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
