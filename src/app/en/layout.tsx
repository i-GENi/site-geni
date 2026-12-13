import type { Metadata, Viewport } from "next";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.institutogeni.org.br"),
  title: { default: "Instituto GENi — Gênero e Interseccionalidades", template: "%s · Instituto GENi" },
  description: "We connect governments and women's movements to transform public policy with racial justice, social participation and territorial leadership.",
  icons: { icon: "/marca/simbolo-vermelho.svg" },
  openGraph: { siteName: "Instituto GENi", locale: "en", type: "website" },
};

export const viewport: Viewport = { themeColor: "#151213", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
