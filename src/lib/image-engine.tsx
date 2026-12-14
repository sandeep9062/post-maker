import satori from "satori";
import { Resvg } from "@resvg/resvg-js";
import sharp from "sharp";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface BannerInput {
  backgroundUrl: string;
  logoUrl?: string;
  businessName: string;
  primaryColor?: string;
  contactInfo?: string;
}

export interface BannerOutput {
  buffer: Buffer;
  format: "png";
  width: number;
  height: number;
}

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const BANNER_WIDTH = 1080;
const BANNER_HEIGHT = 1080;

// ---------------------------------------------------------------------------
// Font loading (cached)
// ---------------------------------------------------------------------------

let _interFont: ArrayBuffer | null = null;
let _interBoldFont: ArrayBuffer | null = null;

async function loadInterFont(): Promise<ArrayBuffer> {
  if (_interFont) return _interFont;
  const resp = await fetch(
    "https://raw.githubusercontent.com/rsms/inter/master/docs/font-files/Inter-Regular.woff",
  );
  _interFont = await resp.arrayBuffer();
  return _interFont;
}

async function loadInterBoldFont(): Promise<ArrayBuffer> {
  if (_interBoldFont) return _interBoldFont;
  const resp = await fetch(
    "https://raw.githubusercontent.com/rsms/inter/master/docs/font-files/Inter-Bold.woff",
  );
  _interBoldFont = await resp.arrayBuffer();
  return _interBoldFont;
}

// ---------------------------------------------------------------------------
// Fetch image helper with streaming (memory-efficient for serverless)
// ---------------------------------------------------------------------------

async function fetchImageBuffer(url: string): Promise<Buffer> {
  const resp = await fetch(url, { signal: AbortSignal.timeout(15_000) });
  if (!resp.ok) throw new Error(`Failed to fetch ${url}: ${resp.status}`);

  const chunks: Buffer[] = [];
  const reader = resp.body?.getReader();
  if (!reader) throw new Error("No response body stream available");

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(Buffer.from(value));
  }

  return Buffer.concat(chunks);
}

// ---------------------------------------------------------------------------
// Image processing helpers (sharp)
// ---------------------------------------------------------------------------

/**
 * Resize and encode a logo image to a PNG buffer with transparency.
 */
async function prepareLogoBuffer(logoUrl: string, maxSize: number = 180): Promise<Buffer> {
  const raw = await fetchImageBuffer(logoUrl);
  return sharp(raw)
    .resize(maxSize, maxSize, { fit: "inside", withoutEnlargement: true })
    .png()
    .toBuffer();
}

/**
 * Convert a PNG buffer to a base64 data URI for use in satori <img> src.
 */
function bufferToDataUri(buf: Buffer, mime: string = "image/png"): string {
  return `data:${mime};base64,${buf.toString("base64")}`;
}

// ---------------------------------------------------------------------------
// JSX → SVG → PNG pipeline
// ---------------------------------------------------------------------------

/**
 * Generates a branded banner image by:
 * 1. Fetching background & logo images
 * 2. Composing a JSX layout via satori → SVG
 * 3. Converting SVG → high-res PNG via @resvg/resvg-js
 * 4. Returning the raw PNG buffer
 *
 * Memory-efficient: uses streamed fetches and sharp buffers throughout.
 */
export async function generateBrandedBanner(input: BannerInput): Promise<BannerOutput> {
  const { backgroundUrl, logoUrl, businessName, primaryColor, contactInfo } = input;

  // --- Load fonts ---
  const [interFont, interBoldFont] = await Promise.all([loadInterFont(), loadInterBoldFont()]);

  // --- Prepare background image as base64 data URI ---
  const bgRaw = await fetchImageBuffer(backgroundUrl);
  const bgResized = await sharp(bgRaw)
    .resize(BANNER_WIDTH, BANNER_HEIGHT, { fit: "cover" })
    .jpeg({ quality: 85 })
    .toBuffer();

  const bgDataUri = bufferToDataUri(bgResized, "image/jpeg");

  // --- Optionally prepare logo as base64 data URI ---
  let logoDataUri: string | null = null;
  if (logoUrl) {
    const logoBuf = await prepareLogoBuffer(logoUrl, 180);
    logoDataUri = bufferToDataUri(logoBuf, "image/png");
  }

  const accentColor = primaryColor ?? "#F5A623";

  // --- Build JSX layout ---
  const jsx = (
    <div
      style={{
        width: BANNER_WIDTH,
        height: BANNER_HEIGHT,
        display: "flex",
        position: "relative",
        overflow: "hidden",
        backgroundColor: "#1B1B3A",
      }}
    >
      {/* Background image layer */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
        }}
      >
        <img
          src={bgDataUri}
          width={BANNER_WIDTH}
          height={BANNER_HEIGHT}
          style={{ objectFit: "cover" }}
        />
      </div>

      {/* Dark overlay for readability */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0.3) 100%)",
        }}
      />

      {/* Logo positioned at bottom-left */}
      {logoDataUri && (
        <div
          style={{
            position: "absolute",
            bottom: 100,
            left: 60,
            display: "flex",
          }}
        >
          <img src={logoDataUri} width={180} height={180} style={{ objectFit: "contain" }} />
        </div>
      )}

      {/* Bottom overlay bar with business name & contact */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 80,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingLeft: 60,
          paddingRight: 60,
          backgroundColor: accentColor,
        }}
      >
        <span
          style={{
            fontFamily: "Inter",
            fontWeight: 700,
            fontSize: 28,
            color: "#1B1B3A",
            letterSpacing: "-0.5px",
          }}
        >
          {businessName}
        </span>
        {contactInfo && (
          <span
            style={{
              fontFamily: "Inter",
              fontWeight: 400,
              fontSize: 18,
              color: "#1B1B3A",
              opacity: 0.8,
            }}
          >
            {contactInfo}
          </span>
        )}
      </div>
    </div>
  );

  // --- JSX → SVG via satori ---
  const svg = await satori(jsx, {
    width: BANNER_WIDTH,
    height: BANNER_HEIGHT,
    fonts: [
      {
        name: "Inter",
        data: interFont,
        weight: 400,
        style: "normal",
      },
      {
        name: "Inter",
        data: interBoldFont,
        weight: 700,
        style: "normal",
      },
    ],
  });

  // --- SVG → high-res PNG via @resvg/resvg-js ---
  const resvg = new Resvg(svg, {
    fitTo: {
      mode: "width",
      value: BANNER_WIDTH,
    },
    dpi: 144,
    background: "rgba(0,0,0,0)",
  });
  const rendered = resvg.render();
  const pngBuffer = rendered.asPng();

  return {
    buffer: Buffer.from(pngBuffer),
    format: "png",
    width: BANNER_WIDTH,
    height: BANNER_HEIGHT,
  };
}
