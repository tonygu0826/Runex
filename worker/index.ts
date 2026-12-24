/** Cloudflare Worker entry point for the vinext-starter template. */
import { handleImageOptimization, DEFAULT_DEVICE_SIZES, DEFAULT_IMAGE_SIZES } from "vinext/server/image-optimization";
import handler from "vinext/server/app-router-entry";
import { handleContactRequest, type ContactBindings } from "./contact";

interface Env extends ContactBindings {
  ASSETS: Fetcher;
  IMAGES: {
    input(stream: ReadableStream): {
      transform(options: Record<string, unknown>): {
        output(options: { format: string; quality: number }): Promise<{ response(): Response }>;
      };
    };
  };
}

// Image security config. SVG sources with .svg extension auto-skip the
// optimization endpoint on the client side (served directly, no proxy).
// To route SVGs through the optimizer (with security headers), set
// dangerouslyAllowSVG: true in next.config.js and uncomment below:
// const imageConfig: ImageConfig = { dangerouslyAllowSVG: true };

// vinext streams inline hydration scripts and styles, and the Ads pixel starts
// inline. Keep external scripts and their telemetry destinations explicit.
const pagePolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "script-src 'self' 'unsafe-inline' https://bzrcdn.openai.com https://static.cloudflareinsights.com",
  "script-src-attr 'none'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self' https://bzr.openai.com https://cloudflareinsights.com",
].join("; ");

function secureResponse(url: URL, upstream: Response) {
  // Copy headers without reading or buffering the response body.
  const response = new Response(upstream.body, upstream);
  const { headers } = response;
  if (url.protocol === "https:" && url.hostname === "runexlogi.com") {
    headers.set("Strict-Transport-Security", "max-age=31536000");
  }
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  if (/^text\/html\b/i.test(headers.get("Content-Type") ?? "")) {
    headers.set("X-Frame-Options", "DENY");
    headers.set("Content-Security-Policy", pagePolicy);
  }
  return response;
}

const worker = {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    if (url.protocol === "http:" && url.hostname !== "localhost") {
      url.protocol = "https:";
      return Response.redirect(url.toString(), 301);
    }

    if (url.pathname === "/api/contact") {
      return secureResponse(url, await handleContactRequest(request, env));
    }

    if (url.pathname === "/_vinext/image") {
      const allowedWidths = [...DEFAULT_DEVICE_SIZES, ...DEFAULT_IMAGE_SIZES];
      const image = await handleImageOptimization(request, {
        fetchAsset: (path) => env.ASSETS.fetch(new Request(new URL(path, request.url))),
        transformImage: async (body, { width, format, quality }) => {
          const result = await env.IMAGES.input(body).transform(width > 0 ? { width } : {}).output({ format, quality });
          return result.response();
        },
      }, allowedWidths);
      return secureResponse(url, image);
    }

    const response = secureResponse(url, await handler.fetch(request, env, ctx));
    // A warm Worker and CDN must re-evaluate the release clock on every request,
    // including pre-release 404s and RSC navigations. Preserve streaming bodies.
    if (url.pathname === "/insights" || url.pathname.startsWith("/insights/") ||
        url.pathname.startsWith("/solutions/") || url.pathname === "/sitemap.xml" ||
        url.pathname === "/llms.txt" || url.pathname === "/api/seo-status") {
      response.headers.set("Cache-Control", "no-store");
      response.headers.set("CDN-Cache-Control", "no-store");
      response.headers.set("Cloudflare-CDN-Cache-Control", "no-store");
    }
    return response;
  },
};

export default worker;
