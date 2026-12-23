import { expect, test } from "@playwright/test";

test("same-locale navigation stays client-side, displays content immediately, and supports history", async ({ page }) => {
  let documents = 0;
  const errors: string[] = [];
  page.on("request", (r) => { if (r.isNavigationRequest() && r.frame() === page.mainFrame()) documents++; });
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/en");
  await page.locator(".consent__actions button").first().click();
  const initial = documents;
  await page.locator('.site-nav__link[href="/en/our-work"]').click();
  await expect(page).toHaveURL(/\/en\/our-work$/);
  await expect(page.locator("h1")).toBeVisible();
  expect(await page.locator("h1").evaluate((el) => getComputedStyle(el).animationName)).toBe("none");
  await page.locator('.site-nav__link[href="/en/contact"]').click();
  await expect(page).toHaveURL(/\/en\/contact$/);
  await expect(page.locator('form input[name="email"]').first()).toBeEnabled();
  await page.goBack();
  await expect(page).toHaveURL(/\/en\/our-work$/);
  await page.goForward();
  await expect(page).toHaveURL(/\/en\/contact$/);
  expect(documents).toBe(initial);
  expect(errors).toEqual([]);
});

test("uncached navigation acknowledges the click while the response is delayed", async ({ page }) => {
  await page.goto("/en");
  await page.locator(".consent__actions button").first().click();
  let release!: () => void;
  const gate = new Promise<void>((resolve) => { release = resolve; });
  await page.route("**/en/approach?*", async (route) => {
    if (route.request().headers().rsc === "1") await gate;
    await route.continue();
  });
  await page.locator('a[href="/en/approach"]').first().evaluate((el: HTMLAnchorElement) => el.click());
  await expect(page.locator(".navigation-progress")).toBeVisible();
  await expect(page.locator(".site-header__brand")).toBeVisible();
  release();
  await expect(page).toHaveURL(/\/en\/approach$/);
  await expect(page.locator(".navigation-progress")).toHaveCount(0);
});

test("prefetch is driven by intent instead of requesting the entire menu at startup", async ({ page }) => {
  const rsc: string[] = [];
  page.on("request", (r) => { if (r.headers().rsc === "1") rsc.push(r.url()); });
  await page.goto("/en");
  await page.locator(".consent__actions button").first().click();
  await page.waitForTimeout(1800);
  // Only the two primary desktop destinations may be eagerly warmed.
  expect(rsc.every((url) => ["/en/contact", "/en/our-work"].includes(new URL(url).pathname))).toBe(true);
  await page.locator('.site-nav__trigger').first().click();
  await page.locator('.mega__all[href="/en/services"]').hover();
  await expect.poll(() => rsc.some((url) => new URL(url).pathname === "/en/services")).toBe(true);
  await page.locator('.mega__all[href="/en/services"]').click();
  await expect(page).toHaveURL(/\/en\/services$/);
});

test("language switching keeps the equivalent page, query, fragment and HTML language", async ({ page }) => {
  await page.goto("/diensten/team-op-afstand?utm_source=test#main");
  const choose = async (lang: string) => {
    await page.locator(".site-header .lang-switch").click();
    await page.locator(`.site-header .lang-menu__link[hreflang="${lang}"]`).click();
  };
  await choose("en");
  await expect(page).toHaveURL(/\/en\/services\/remote-team\?utm_source=test#main$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await choose("fr");
  await expect(page).toHaveURL(/\/fr\/services\/equipe-a-distance\?utm_source=test#main$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
  await choose("de");
  await expect(page).toHaveURL(/\/de\/leistungen\/remote-team\?utm_source=test#main$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "de");
  await choose("nl");
  await expect(page).toHaveURL(/\/diensten\/team-op-afstand\?utm_source=test#main$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "nl-NL");
});

test("query-only contact navigation updates intent without losing the form draft", async ({ page }) => {
  await page.goto("/en/contact?intent=ai");
  await expect(page.locator('input[name="intent"][value="ai"]')).toBeChecked();
  await page.locator('form input[name="name"]').first().fill("Retained draft");
  // The service links include the advice intent and hash anchor for the same contact page.
  await page.evaluate(() => window.history.pushState(null, "", "/en/contact?intent=advies#bericht"));
  await expect(page.locator('input[name="intent"][value="advies"]')).toBeChecked();
  await expect(page.locator('form input[name="name"]').first()).toHaveValue("Retained draft");
});

test("mobile menus close on navigation and direct aliases and unknown URLs behave correctly", async ({ page, request }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/en");
  await page.locator(".consent__actions button").first().click();
  await page.locator(".burger").click();
  await page.locator('.sheet__link[href="/en/contact"]').click();
  await expect(page).toHaveURL(/\/en\/contact$/);
  await expect(page.locator(".burger")).toHaveAttribute("aria-expanded", "false");
  for (const [source, target] of [["/nl/services/team", "/diensten/team-op-afstand"], ["/en/work", "/en/our-work"], ["/nl/partner", "/partner/techbuddy"]]) {
    const response = await request.get(`${source}?utm_source=test`, { maxRedirects: 0 });
    expect(response.status()).toBe(301);
    expect(new URL(response.headers().location, "https://test.invalid").pathname).toBe(target);
  }
  for (const route of ["/en/not-a-page", "/en/missing.page", "/en/services/not-a-service", "/en/our-work/not-a-case"]) expect((await request.get(route)).status()).toBe(404);
  expect((await request.get("/casestudies/retired")).status()).toBe(410);
});
