// The real root layout (with <html lang>) is src/app/[locale]/layout.tsx, so each locale
// renders its own lang attribute statically. This pass-through keeps Next's app root valid.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
