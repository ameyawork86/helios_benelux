import { legalPolicies, policyReady } from "../src/content/legal";
import { company, facts } from "../src/lib/site";
import { leadConfigurationErrors } from "../src/lib/lead-security";

const failures = leadConfigurationErrors({ ...process.env, NODE_ENV: "production" });
for (const [name, value] of Object.entries(facts)) if (!value.verified) failures.push(`Unapproved company fact: ${name}`);
for (const [name, value] of Object.entries(company)) if (value && typeof value === "object" && "verified" in value && !value.verified) failures.push(`Unapproved company detail: ${name}`);
for (const key of ["kvk", "vat"] as const) if (!company[key].trim()) failures.push(`Missing company registration: ${key}`);
for (const [name, policy] of Object.entries(legalPolicies)) if (!policyReady(policy)) failures.push(`Approved bilingual legal text/version: ${name}`);
if (legalPolicies.privacy.version !== process.env.LEAD_CONSENT_VERSION) failures.push("LEAD_CONSENT_VERSION must equal the published privacy policy version");
if (process.env.LEAD_TRUSTED_PROXY !== "cloudflare" && process.env.LEAD_TRUSTED_PROXY !== "forwarded") failures.push("Configure a trusted proxy with overwritten headers and restrict direct origin access before release");
if (process.env.SITE_INDEXABLE !== "true") failures.push("Set SITE_INDEXABLE=true only for the public production release");
if (failures.length) {
  console.error("Release prerequisites are incomplete:\n" + [...new Set(failures)].map((value) => `- ${value}`).join("\n"));
  process.exitCode = 1;
} else console.info("Application release prerequisites passed. Verify edge controls, final lead delivery, and rollback separately.");
