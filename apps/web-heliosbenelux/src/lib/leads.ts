import { z } from "zod";
import { locales } from "@/lib/i18n";

export const leadIntents = ["team", "general", "advies", "ai", "partner", "callback"] as const;
export type LeadIntent = (typeof leadIntents)[number];
export const callbackSlots = ["09:00 – 10:00", "10:00 – 12:00", "13:00 – 15:00", "15:00 – 17:00"] as const;
export const teamRoles = ["ba", "ux", "architect", "backend", "frontend", "fullstack", "tester", "devops", "mobile", "data"] as const;

const optionalUrl = z.union([z.literal(""), z.url({ protocol: /^https?$/ }).max(200)]).default("");
const common = {
  submissionId: z.uuid(),
  locale: z.enum(locales),
  name: z.string().trim().min(1).max(120),
  email: z.email().max(200),
  phone: z.string().trim().max(40).default(""),
  company: z.string().trim().max(160).default(""),
  website: optionalUrl,
  country: z.string().max(20).refine((v) => ["", "NL", "BE", "LU", "OTHER"].includes(v)).default(""),
  message: z.string().trim().max(1000).default(""),
  newsletter: z.boolean().default(false),
  consent: z.literal(true),
  pagePath: z.string().max(300).regex(/^\/(?!\/)[^\r\n?#]*$/).default("/"),
  turnstileToken: z.string().max(4096).optional(),
  hp: z.string().max(500).optional(),
};

const emptyDetails = z.strictObject({}).default({});
const contact = z.strictObject({ ...common, form: z.literal("contact"), intent: z.enum(["general", "team", "advies", "ai", "partner"]), details: emptyDetails });
const callback = z.strictObject({
  ...common, form: z.literal("callback"), intent: z.literal("callback"),
  phone: z.string().trim().min(3).max(40).regex(/^[+\d\s().-]+$/),
  details: z.strictObject({ preferredSlot: z.enum(callbackSlots), timezone: z.literal("Europe/Amsterdam") }),
});
const partner = z.strictObject({
  ...common, form: z.literal("partner"), intent: z.literal("partner"),
  details: z.strictObject({ partnerRole: z.enum(["techbuddy", "channel"]), linkedin: optionalUrl }),
});
const builder = z.strictObject({
  ...common, form: z.literal("builder"), intent: z.literal("team"),
  details: z.strictObject({
    team: z.array(z.strictObject({ role: z.enum(teamRoles), count: z.number().int().min(1).max(20), skills: z.string().trim().max(160) })).min(1).max(8),
    totalPeople: z.number().int().min(1).max(160),
    start: z.enum(["asap", "weeks", "flexible"]),
    mode: z.enum(["remote", "onsite", "hybrid"]),
    expectedStart: z.iso.date(),
  }).refine((d) => d.totalPeople === d.team.reduce((n, r) => n + r.count, 0), { path: ["totalPeople"], message: "Team count does not match" }),
});

/** Contact intent chips are distinct from structured builder/partner/callback forms. */
export const leadSchema = z.discriminatedUnion("form", [contact, callback, partner, builder]);
export type LeadInput = z.input<typeof leadSchema>;
type BrowserFields<T> = T extends unknown ? Omit<T, "locale" | "pagePath" | "turnstileToken" | "submissionId"> : never;
export type LeadSubmission = BrowserFields<LeadInput>;
export const isEmail = (value: string) => z.email().safeParse(value.trim()).success;
