import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getDictionary } from "@/content/dictionary";
import type { Locale } from "@/lib/i18n";

/**
 * Social preview image (Open Graph and X), 1200 x 630: the sunrise banner in one frame.
 * Served as static PNGs at /og-nl.png, /og-en.png, /og-fr.png and /og-de.png (paths with an extension, so the locale
 * middleware leaves them alone), generated once at build time.
 */
export const ogSize = { width: 1200, height: 630 };

const tagline: Record<Locale, string> = {
  nl: "Nederlandse regie · remote engineeringteam · binnen 3 weken van start",
  en: "Dutch leadership · remote engineering team · started within 3 weeks",
  fr: "Pilotage néerlandais · équipe d'ingénieurs à distance · opérationnelle en 3 semaines",
  de: "Niederländische Leitung · Remote-Entwicklungsteam · startklar in 3 Wochen",
};

export async function renderOgImage(locale: Locale) {
  const t = getDictionary(locale);
  const logo = await readFile(join(process.cwd(), "public", "brand", "helios-benelux-logo-white.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  const font = (weight: 400 | 700) => readFile(join(process.cwd(), "public", "fonts", `poppins-${weight}.woff`));
  const [regular, bold] = await Promise.all([font(400), font(700)]);
  const lines = t.hero.title;
  const accents = t.hero.titleAccent;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          position: "relative",
          overflow: "hidden",
          background: "linear-gradient(180deg, #001520 0%, #00293d 62%, #0a3550 100%)",
          color: "#f4efe6",
          fontFamily: "Poppins",
        }}
      >
        {/* Warm glow and the rising sun, cut by the bottom edge */}
        <div
          style={{
            position: "absolute",
            left: 600 - 520,
            top: 330,
            width: 1040,
            height: 1040,
            borderRadius: 9999,
            background: "radial-gradient(circle, rgba(255,150,60,0.42) 0%, rgba(255,122,26,0.16) 38%, rgba(255,122,26,0) 66%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 600 - 230,
            top: 450,
            width: 460,
            height: 460,
            borderRadius: 9999,
            background: "radial-gradient(circle at 50% 45%, #fff6dc 0%, #ffd27a 26%, #ffa23a 58%, #f26b12 86%, #c2410c 100%)",
            boxShadow: "0 0 80px 24px rgba(255,140,40,0.55)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            paddingTop: 64,
          }}
        >
          <img src={logoSrc} width={259} height={49} alt="" />
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 40 }}>
            {lines.map((line, i) => {
              const accent = accents[i] ?? "";
              const at = accent ? line.indexOf(accent) : -1;
              return (
                <div key={line} style={{ display: "flex", fontSize: 60, fontWeight: 700, lineHeight: 1.12, letterSpacing: -1 }}>
                  {at < 0 ? (
                    line
                  ) : (
                    <>
                      {at > 0 && <span style={{ whiteSpace: "pre" }}>{line.slice(0, at)}</span>}
                      <span style={{ color: "#ff8a2a" }}>{accent}</span>
                      {at + accent.length < line.length && <span style={{ whiteSpace: "pre" }}>{line.slice(at + accent.length)}</span>}
                    </>
                  )}
                </div>
              );
            })}
          </div>
          <div style={{ display: "flex", marginTop: 26, fontSize: 25, color: "rgba(222,232,238,0.82)" }}>{tagline[locale]}</div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Poppins", data: regular, weight: 400, style: "normal" },
        { name: "Poppins", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}
