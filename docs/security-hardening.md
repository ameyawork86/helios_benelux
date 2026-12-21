# Security hardening — 18 December 2026

This change addresses the dependency and application security findings from the initial review. It does not supply real service credentials, approve company claims, or invent legal policies.

## Dependency changes

| Package | Before | After |
|---|---|---|
| Next.js | 15.5.4 | 15.5.31 |
| React / React DOM | 19.1.1 | 19.1.10 |
| Zod | 3.25.76 | 4.6.7 |
| Sharp | 0.34.5 | 0.35.6 |
| PostCSS | 8.4.31 | 8.5.35, enforced by pnpm override |

Next.js 15.5.31 includes the December security release without a major framework migration. See the [official release notice](https://nextjs.org/blog/december-2026-security-release). Dependency audit results are point-in-time evidence; run `pnpm audit` regularly and review update PRs.

## Application changes

- Origin checks compare complete configured origins and ignore request Host/X-Forwarded-Host for authorization.
- Forwarded client IPs are ignored unless `LEAD_TRUSTED_PROXY` explicitly selects the deployed proxy. Invalid IP strings are ignored. The proxy must overwrite these headers and block direct origin access.
- Rate-limit entries use fixed counters, expiration, and a hard table capacity; rejected attempts do not allocate timestamp arrays. A full live table rejects new buckets. This remains an in-process secondary control; enforce a shared edge limit for multiple instances.
- Bodies are read from a stream with a 20 KB accumulation limit and a ten-second read deadline, including chunked requests.
- Strict Zod 4 schemas distinguish contact intent chips from structured builder, callback, and partner requests. Unknown fields, arbitrary details, invalid URLs, oversized values, mismatched team counts, and malformed submissions are rejected.
- Production lead processing requires an HTTPS upstream, token, both Turnstile keys, and a version matching approved bilingual privacy text. Missing requirements return 503. Development without an upstream logs only form/intent metadata, never personal fields.
- Turnstile responses must succeed, match an allowed hostname, and have action `lead`. Redirects are rejected for verification and upstream requests so credentials cannot follow a redirect.
- Logical submission IDs survive retries and are bound to validated content in upstream idempotency keys. Changed form data gets a new ID. Browser requests have a timeout and an in-flight guard. The external lead service must honor idempotency keys to provide durable deduplication.
- All four forms explicitly use POST, and their controls stay disabled until hydration. Without application JavaScript, the page offers telephone/email as alternatives; no GET fallback can expose personal fields in navigation URLs.
- HTML receives a new CSP nonce on every response; framework scripts and JSON-LD use that nonce. Script policy has no `unsafe-inline`, and production has no `unsafe-eval`. Inline style attributes remain permitted because visual components use them. Objects/framing/base/form destinations are restricted.
- CSP requires server-rendered HTML and `private, no-store` responses. Metadata, text assets, and social images can remain static. Do not add CDN HTML caching that reuses response nonces. Evaluate production response time/capacity after this rendering change.
- The image optimizer accepts only the exact source image paths/query used by the site. SVG optimization stays disabled. Build output directories are restricted to `.next` or `.next-<name>` so configuration cannot publish build artifacts inside a static root.
- Cookie choices tolerate blocked storage and are versioned with the approved cookie policy. GTM stays disabled until that policy is approved and the visitor opts in. Container contents and third-party cookie withdrawal behavior still require integration testing.
- Unreviewed insight articles are excluded from public selection and detail routes. Previewing/editing them remains possible in their source files; approve the `reviewed` flag only after editorial review.
- Indexing now needs `SITE_INDEXABLE=true`; staging/local defaults are noindex/disallowed. This is crawler guidance, not an access-control boundary: protect private previews at the edge.

Related report defects were also corrected: builder contact fields survive Back/Next, displayed/submitted start dates share the Amsterdam timezone, work filters include the featured case, the intended serif heading font wins the CSS cascade, reveal/slider enhancement waits for its own JavaScript, and combined legacy redirects preserve campaign queries in one redirect.

## Validation commands

From this workspace root:

```powershell
pnpm install --frozen-lockfile --ignore-scripts
pnpm audit
pnpm test
$env:NEXT_DIST_DIR = '.next-verify'
$env:NEXT_TELEMETRY_DISABLED = '1'
pnpm --filter web-heliosbenelux build
pnpm --filter web-heliosbenelux exec tsc --noEmit --noUnusedLocals --noUnusedParameters
pnpm --filter web-heliosbenelux exec playwright install chromium
pnpm test:e2e
pnpm check:release
```

`check:release` is expected to fail until the prerequisites below are supplied. Security tests use synthetic data and mocked external verification/lead delivery. They never send real leads. Browser tests start the production build on localhost:3103; the ordinary development server remains on port 3003. An existing Chromium can be selected with `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`.

The GitHub workflow runs dependency scanning, security tests, the production build/typecheck, and browser checks. It assumes this nested workspace is the repository root. If the surrounding `Monorepo` becomes the repository root, relocate the workflow there and set the working directory; the parent workspace still does not automatically include this app. The workflow itself has not been run on GitHub from this local copy.

## Production prerequisites that remain external

1. Add real approved bilingual privacy/cookie/terms sections, versions, and approval states in `src/content/legal.ts`. Set `LEAD_CONSENT_VERSION` to exactly the privacy version. Empty text cannot pass approval checks. Production lead intake stays closed while privacy is unapproved; analytics stays disabled while cookies are unapproved.
2. Verify the company facts/contact details in `src/lib/site.ts` and supply KvK/VAT identifiers. Existing values remain visible in the preview and must not be treated as approved facts.
3. Set the HTTPS platform URL/token and both Turnstile keys. Register the actual hostnames for the `lead` action. Test a synthetic request through storage and final sales/CRM delivery, including timeouts and retries. This repository still does not implement that external service.
4. Configure the selected trusted proxy to overwrite the client-IP header and restrict direct origin access. Add an edge body-size limit and distributed rate limit; verify monitoring and rollback. A source-level trust setting cannot provision these external controls.
5. Add necessary preview origins explicitly, protect previews, and turn on `SITE_INDEXABLE` only for the public production deployment.
6. Review the actual GTM container, destinations permitted by CSP, consent withdrawal, production accessibility, and performance. Do not weaken script CSP with `unsafe-inline` to make an unreviewed integration work.

The original report's remaining branding and structured-data polish (higher-resolution logo, extra page schemas, client-approved imagery) is separate from these security fixes.

## Verified result

- Full dependency audit: **zero advisories** (the initial audit reported 46).
- Security regression tests: **17 passed**.
- Production browser scenarios: **8 passed**, including parser-inserted script blocking, safe non-JavaScript forms, retries, all four lead forms, builder state, draft publication, and blocked cookie storage. Real lead-service/Turnstile responses were mocked.
- Production build and strict TypeScript/unused-code checks: passed.
- HTTP verification: **84 public pages**, **35 configured redirects**, **8 unpublished article URLs returning 404**, and **84 unique CSP nonces**; staging robots disallow indexing.
- Release prerequisites: correctly fail with the supplied draft policies/unapproved facts and absent credentials. This is an intentional deployment block, not a passing production-readiness claim.

Detailed logs and JSON evidence are in `../../reports/helios-benelux/` in the supplied workspace, alongside the original report. A source snapshot was saved before editing. The GitHub workflow and actual edge/CRM integrations were not executed remotely.
