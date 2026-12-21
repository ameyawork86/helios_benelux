import Image from "next/image";

/**
 * Helios Benelux logo: the three-hands mark (cut from the supplied logo image, public/brand/) with
 * the wordmark set as live Montserrat text, so it stays sharp at any size and can be navy on light
 * grounds and white on dark ones. The supplied image itself has white lettering and is kept as
 * public/brand/helios-benelux-logo-white.png. Swap the mark for a vector original when one exists.
 */
export function LogoMark({ size = 36 }: { size?: number }) {
  return <Image src="/brand/helios-mark.png" alt="" width={size} height={size} className="logo__mark" unoptimized priority />;
}

export function Logo({ inverse = false, tagline = false }: { inverse?: boolean; tagline?: boolean }) {
  return (
    <span className={`logo${inverse ? " logo--inverse" : ""}`}>
      <LogoMark />
      <span className="logo__type">
        <span className="logo__word">Helios</span>
        <span className="logo__descriptor">Benelux B.V.</span>
      </span>
      {tagline && (
        <span className="logo__tagline">
          <span>Think</span>
          <span>Transform</span>
          <span>Thrive</span>
        </span>
      )}
    </span>
  );
}
