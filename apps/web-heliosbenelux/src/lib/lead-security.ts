import { isIP } from "node:net";

export class RequestBodyError extends Error {
  constructor(public readonly status: number) { super("Request body rejected"); }
}

/** Never accumulate an unbounded body, even without Content-Length. */
export async function readLimitedBody(request: Request, maxBytes = 20_000, timeoutMs = 10_000): Promise<string> {
  if (!request.body) throw new RequestBodyError(400);
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const deadline = new Promise<never>((_, reject) => {
    timer = setTimeout(() => { reject(new RequestBodyError(408)); void reader.cancel().catch(() => {}); }, timeoutMs);
  });
  try {
    while (true) {
      const { done, value } = await Promise.race([reader.read(), deadline]);
      if (done) break;
      total += value.byteLength;
      if (total > maxBytes) {
        void reader.cancel().catch(() => {});
        throw new RequestBodyError(413);
      }
      chunks.push(value);
    }
    const buffer = new Uint8Array(total);
    let offset = 0;
    for (const chunk of chunks) { buffer.set(chunk, offset); offset += chunk.byteLength; }
    return new TextDecoder("utf-8", { fatal: true }).decode(buffer);
  } finally {
    clearTimeout(timer);
    reader.releaseLock();
  }
}

/** Fixed-size entries, capped count and capacity. A full live table fails closed. */
export class LeadRateLimiter {
  private readonly buckets = new Map<string, { count: number; until: number }>();
  constructor(private readonly max = 5, private readonly windowMs = 600_000, private readonly capacity = 5000) {}
  limited(key: string, now = Date.now()): boolean {
    const current = this.buckets.get(key);
    if (current && current.until > now) {
      if (current.count >= this.max) return true;
      current.count++;
      return false;
    }
    if (this.buckets.size >= this.capacity) {
      for (const [ip, bucket] of this.buckets) if (bucket.until <= now) this.buckets.delete(ip);
      if (!this.buckets.has(key) && this.buckets.size >= this.capacity) return true;
    }
    this.buckets.set(key, { count: 1, until: now + this.windowMs });
    return false;
  }
  get size() { return this.buckets.size; }
}

export function allowedLeadOrigins(env = process.env): Set<string> {
  const values = [env.NEXT_PUBLIC_SITE_URL ?? "https://www.heliosbenelux.nl", ...(env.LEAD_ALLOWED_ORIGINS ?? "").split(",")];
  const allowed = new Set<string>();
  for (const value of values) {
    if (!value.trim()) continue;
    try {
      const url = new URL(value.trim());
      if (url.username || url.password || url.pathname !== "/" || url.search || url.hash) continue;
      if (url.protocol === "https:" || (env.NODE_ENV !== "production" && url.protocol === "http:")) allowed.add(url.origin);
    } catch { /* Invalid configuration grants no origin permission. */ }
  }
  return allowed;
}

export function sameLeadOrigin(request: Request, env = process.env): boolean {
  const origin = request.headers.get("origin");
  if (!origin || origin === "null") return false;
  if (allowedLeadOrigins(env).has(origin)) return true;
  if (env.NODE_ENV === "production") return false;
  try {
    const url = new URL(request.url);
    return ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname) && origin === url.origin;
  } catch { return false; }
}

/** Enable only when the named proxy overwrites these headers and direct origin access is blocked. */
export function trustedClientIp(request: Request, env = process.env): string {
  const candidate = env.LEAD_TRUSTED_PROXY === "cloudflare"
    ? request.headers.get("cf-connecting-ip")
    : env.LEAD_TRUSTED_PROXY === "forwarded"
      ? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
      : null;
  return candidate && isIP(candidate) ? candidate : "unknown";
}

export function leadConfigurationErrors(env = process.env): string[] {
  if (env.NODE_ENV !== "production") return [];
  const errors: string[] = [];
  try {
    const url = new URL(env.PLATFORM_API_URL ?? "");
    if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash) errors.push("PLATFORM_API_URL");
  } catch { errors.push("PLATFORM_API_URL"); }
  for (const key of ["PLATFORM_API_TOKEN", "NEXT_PUBLIC_TURNSTILE_SITE_KEY", "TURNSTILE_SECRET_KEY"]) if (!env[key]?.trim()) errors.push(key);
  if (!env.LEAD_CONSENT_VERSION?.trim() || /(?:draft|placeholder|(?:^|[-_])v?0$)/i.test(env.LEAD_CONSENT_VERSION)) errors.push("LEAD_CONSENT_VERSION");
  if (!["none", "cloudflare", "forwarded"].includes(env.LEAD_TRUSTED_PROXY ?? "none")) errors.push("LEAD_TRUSTED_PROXY");
  if (!allowedLeadOrigins(env).size) errors.push("NEXT_PUBLIC_SITE_URL");
  return errors;
}
