import type { Metadata, Viewport } from "next";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.institutogeni.org.br"),
  title: { default: "Instituto GENi — Gênero e Interseccionalidades", template: "%s · Instituto GENi" },
  description: "Conectamos governos e movimentos de mulheres para transformar políticas públicas com justiça racial, participação social e protagonismo territorial.",
  icons: { icon: "/marca/simbolo-vermelho.svg" },
  openGraph: { siteName: "Instituto GENi", locale: "pt_BR", type: "website" },
};

export const viewport: Viewport = { themeColor: "#151213", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
