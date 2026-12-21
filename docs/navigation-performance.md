# Navigation and routing — 21 December 2026

The site keeps its per-response nonce CSP and server-rendered HTML. These fixes improve navigation without introducing shared HTML caching or weakening the security controls.

## Changes

- Site links use native Next.js client navigation. Only the two primary desktop destinations (work/contact) preload automatically. Other links fully prefetch on pointer, keyboard-focus, or touch intent; intent warming respects data-saving connections.
- Removed the header's burst of requests for the entire menu. Fully prefetched pages use Next.js's existing browser router cache, including revisits, without experimental cache settings.
- New-page headings, descriptions, controls, and hero photos no longer wait for entrance fades. Decorative background motion and reduced-motion behavior remain available.
- Slow/uncached links show immediate, accessible navigation feedback while the existing page stays interactive. Modified clicks, external destinations, downloads and same-page anchors retain native behavior.
- Language switching keeps the equivalent translated route plus its query/fragment and updates the document language. Contact intent follows query-only changes without remounting the form.
- Known internal and wrong-language aliases redirect directly to their canonical localized paths. Query parameters survive normalization. Unknown dotted paths receive the localized 404; retired paths retain 410.
- Middleware no longer imports the complete bilingual case-study content. Tests verify the lightweight legacy mappings against the authored cases.
- The glow-card observer processes added/removed subtrees instead of rescanning the whole document after every DOM mutation, and releases detached cards.
- Development uses Turbopack. Development still compiles pages on their first visit; use the optimized preview for responsive local browsing without that compilation wait.

## Fast local browsing

From `Monorepo/Helios-Benelux-main`, stop any existing server on port 3003, then run:

```powershell
pnpm preview
# or: npm.cmd run preview
```

This builds once into `.next-preview` and serves the optimized site at http://localhost:3003. The port is checked before building, so an already-running server's files are not overwritten. Re-run after source changes. Use `pnpm dev:benelux` when you need live editing/hot reload; its first-visit compilation cost is expected.

Production lead submission still requires the approved privacy text and service settings described in [security-hardening.md](security-hardening.md). Local preview does not bypass those checks.

## Verification

Eight identical same-language transitions were measured in production mode on this local machine. Timing ends when the new H1 is fully opaque, not when every lazy image has downloaded. These are local diagnostic measurements, not field Core Web Vitals or a guarantee for other devices/networks.

| Measurement | Before | After |
|---|---:|---:|
| Median click to fully visible page title | 731.5 ms | 145 ms |
| Startup route-data requests | 27 | 2 |
| Startup same-origin requests | 61 | 28 |
| Full document reloads across eight same-language transitions | 0 | 0 |
| Middleware bundle | 90.6 KB | 36.9 KB |

The observed development-mode cold transitions took approximately 3–4 seconds on several routes. The optimized preview removes development compilation from browsing.

Validation passed:

- Production build and strict TypeScript/unused-code checks.
- 21 unit/security/routing checks.
- 15 browser scenarios, covering history, delayed responses, selective prefetch, language switching, query/fragment handling, mobile navigation, aliases/error pages, hydration and existing form/security protections.
- HTTP checks for 84 public pages, 109 canonical/legacy redirects with preserved query parameters, eight representative 404/410 paths, and fresh CSP nonces on all 84 page responses.

Evidence is saved in `reports/helios-benelux/navigation-2026-12-21/` in the enclosing workspace, including before/after JSON, a source snapshot, browser output and build output. Next.js documents production [Link prefetching](https://nextjs.org/docs/15/app/api-reference/components/link) and [browser router cache behavior](https://nextjs.org/docs/15/app/building-your-application/caching#client-side-router-cache).
