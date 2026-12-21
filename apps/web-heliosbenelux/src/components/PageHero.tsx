import { SunHero } from "./SunHero";

type Crumb = { href?: string; label: string };

/** Inner-page banner without a photo: the sunrise banner (SunHero) with breadcrumb, title, lead and actions. */
export function PageHero({
  title,
  accent,
  lead,
  crumbs,
  crumbLabel,
  eyebrow,
  size = "md",
  children,
}: {
  title: string;
  accent?: string;
  lead?: string;
  crumbs?: Crumb[];
  crumbLabel?: string;
  eyebrow?: React.ReactNode;
  size?: "sm" | "md" | "lg";
  children?: React.ReactNode;
}) {
  return (
    <SunHero title={title} accent={accent} lead={lead} crumbs={crumbs} crumbLabel={crumbLabel} eyebrow={eyebrow} size={size}>
      {children}
    </SunHero>
  );
}
