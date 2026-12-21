import { expect, test } from "@playwright/test";

test("extension-added body attributes do not trigger hydration errors", async ({ page }) => {
  const hydrationErrors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error" && /hydrat|didn't match/i.test(message.text())) hydrationErrors.push(message.text());
  });
  page.on("pageerror", (error) => hydrationErrors.push(error.message));
  // Model extension DOM changes before the application hydrates, preserving the response CSP.
  await page.route("**/en/services/remote-team", async (route) => {
    const response = await route.fetch();
    const html = await response.text();
    await route.fulfill({ response, body: html.replace(/<body(?=[\s>])/, '<body data-new-gr-c-s-check-loaded="14.1356.0" data-gr-ext-installed=""') });
  });
  const response = await page.goto("/en/services/remote-team");
  await expect(page.locator(".consent")).toBeVisible();
  await page.locator(".consent__actions button").first().click();
  await expect(page.locator(".consent")).toHaveCount(0);
  await expect(page.locator("body")).toHaveAttribute("data-new-gr-c-s-check-loaded", "14.1356.0");
  const nonce = response!.headers()["content-security-policy"].match(/'nonce-([^']+)'/)![1];
  const jsonLdNonces = await page.locator('script[type="application/ld+json"]').evaluateAll((nodes) => nodes.map((node) => (node as HTMLScriptElement).nonce));
  expect(jsonLdNonces.length).toBeGreaterThan(0);
  expect(jsonLdNonces.every((value) => value === nonce)).toBe(true);
  expect(hydrationErrors).toEqual([]);
});

test("nonce CSP hydrates the site and blocks injected script execution", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  // Simulate untrusted parser-inserted HTML. CDP page.evaluate is a trusted execution
  // context and is not an appropriate model of an HTML injection under strict-dynamic.
  await page.route("**/en/contact", async (route) => {
    const response = await route.fetch();
    const html = await response.text();
    await route.fulfill({ response, body: html.replace("</body>", '<script id="injected-payload">window.__unexpectedExecution = true</script></body>') });
  });
  const response = await page.goto("/en/contact");
  const policy = response!.headers()["content-security-policy"];
  expect(policy).toContain("'strict-dynamic'");
  expect(policy).not.toContain("'unsafe-eval'");
  const nonce = policy.match(/'nonce-([^']+)'/)![1];
  const scripts = await page.locator("script:not([type='application/ld+json']):not(#injected-payload)").evaluateAll((nodes) => nodes.map((node) => (node as HTMLScriptElement).nonce));
  expect(scripts.length).toBeGreaterThan(0);
  expect(scripts.every((value) => value === nonce)).toBe(true);
  await expect(page.locator('input[name="name"]').first()).toBeEnabled();
  expect(await page.evaluate(() => "__unexpectedExecution" in window)).toBe(false);
  expect(errors).toEqual([]);
});

test("disabled JavaScript never enables a GET form fallback", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(`${baseURL}/en/contact`);
  for (const form of await page.locator("form").all()) {
    await expect(form).toHaveAttribute("method", "post");
    await expect(form).toHaveAttribute("action", "/api/leads");
    await expect(form.locator('button[type="submit"]')).toBeDisabled();
    await expect(form.locator('input[name="email"]')).toBeDisabled();
  }
  expect(page.url()).not.toContain("email=");
  await context.close();
});

test("blocked application bundles keep baseline content readable", async ({ page }) => {
  await page.route("**/_next/static/**/*.js", (route) => route.abort());
  await page.goto("/");
  await expect(page.locator("h1")).toBeVisible();
  expect(await page.locator('[data-reveal] > *').first().evaluate((el) => getComputedStyle(el).opacity)).toBe("1");
  expect(await page.locator(".svc__track").evaluate((el) => getComputedStyle(el).display)).toBe("grid");
  await expect(page.locator(".svc__slide")).toHaveCount(4);
});

test("contact retries preserve a logical submission ID and reset after edits", async ({ page }) => {
  const payloads: Array<Record<string, unknown>> = [];
  await page.route("**/api/leads", async (route) => {
    payloads.push(route.request().postDataJSON());
    await route.fulfill({ status: payloads.length < 3 ? 502 : 200, contentType: "application/json", body: payloads.length < 3 ? '{"error":"upstream"}' : '{"ok":true}' });
  });
  await page.goto("/en/contact?intent=ai#bericht");
  const form = page.locator("form").first();
  await form.locator('[name="name"]').fill("Synthetic Test");
  await form.locator('[name="email"]').fill("synthetic@example.invalid");
  await form.locator('[name="consent"]').check();
  await form.locator('[type="submit"]').click();
  await expect(form.locator(".form-status")).not.toBeEmpty();
  await form.locator('[type="submit"]').click();
  await expect.poll(() => payloads.length).toBe(2);
  await expect(form.locator('[type="submit"]')).toBeEnabled();
  expect(payloads[0].submissionId).toBe(payloads[1].submissionId);
  await form.locator('[name="message"]').fill("New details");
  await form.locator('[type="submit"]').click();
  await page.waitForURL("**/en/thank-you");
  expect(payloads[2].submissionId).not.toBe(payloads[1].submissionId);
  expect(payloads[2].intent).toBe("ai");
});

test("team builder preserves the contact draft and submits a bounded composition", async ({ page }) => {
  let payload: Record<string, unknown> | undefined;
  await page.route("**/api/leads", async (route) => {
    payload = route.request().postDataJSON();
    await route.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}' });
  });
  await page.goto("/en/build-your-team");
  await page.locator(".builder__nav button").last().click();
  await page.locator(".builder__nav button").last().click();
  await page.locator('[name="name"]').fill("Synthetic Test");
  await page.locator('[name="email"]').fill("synthetic@example.invalid");
  await page.locator(".builder__nav button").first().click();
  await page.locator(".builder__nav button").last().click();
  await expect(page.locator('[name="email"]')).toHaveValue("synthetic@example.invalid");
  await page.locator('[name="consent"]').check();
  await page.locator('[type="submit"]').click();
  await page.waitForURL("**/en/thank-you");
  expect(payload?.form).toBe("builder");
  expect(payload?.details).toMatchObject({ totalPeople: 2 });
});

test("callback and partner forms still reach the thank-you page", async ({ page }) => {
  await page.route("**/api/leads", (route) => route.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}' }));
  await page.goto("/en/contact");
  const callback = page.locator("form").nth(1);
  await callback.locator('[name="name"]').fill("Synthetic Test");
  await callback.locator('[name="email"]').fill("synthetic@example.invalid");
  await callback.locator('[name="phone"]').fill("+31 600000000");
  await callback.locator('[name="consent"]').check();
  await callback.locator('[type="submit"]').click();
  await page.waitForURL("**/en/thank-you");
  await page.goto("/en/partner/techbuddy");
  await page.locator('[name="name"]').fill("Synthetic Test");
  await page.locator('[name="email"]').fill("synthetic@example.invalid");
  await page.locator('[name="consent"]').check();
  await page.locator('form [type="submit"]').click();
  await page.waitForURL("**/en/thank-you");
});

test("draft articles are not published and all work industries have results", async ({ page, request }) => {
  expect((await request.get("/en/insights/nearshore-or-offshore")).status()).toBe(404);
  await page.goto("/");
  await expect(page.locator("#insights-title")).toHaveCount(0);
  expect(await page.locator("h1").evaluate((el) => getComputedStyle(el).fontFamily)).toContain("Source Serif 4");
  await page.goto("/en/our-work");
  await expect(page.locator(".filter__grid > li")).toHaveCount(25);
  await page.getByRole("button", { name: "IT & communication", exact: true }).click();
  await expect(page.locator(".filter__grid > li")).toHaveCount(1);
});

test("cookie preferences still work when persistent storage is blocked", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.addInitScript(() => Object.defineProperty(window, "localStorage", { get() { throw new DOMException("Blocked", "SecurityError"); } }));
  await page.goto("/en");
  await page.getByRole("button", { name: "Necessary only", exact: true }).click();
  await expect(page.locator(".consent")).toHaveCount(0);
  expect(errors).toEqual([]);
});
