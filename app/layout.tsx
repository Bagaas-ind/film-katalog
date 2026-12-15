import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "CINELOG — Katalog Film",
    template: "%s | CINELOG",
  },
  description:
    "Jelajahi katalog film, temukan informasi judul, dan simpan film favorit Anda di CINELOG.",
  applicationName: "CINELOG",
  keywords: ["katalog film", "database film", "ulasan film", "CINELOG"],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "CINELOG",
    title: "CINELOG — Katalog Film",
    description:
      "Jelajahi katalog film dan temukan tontonan berikutnya di CINELOG.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}