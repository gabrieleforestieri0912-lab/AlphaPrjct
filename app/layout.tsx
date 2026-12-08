import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { config as fontAwesomeConfig } from "@fortawesome/fontawesome-svg-core";
import "./globals.css";

// Il CSS di Font Awesome è importato qui sopra: evita che venga iniettato a runtime.
fontAwesomeConfig.autoAddCss = false;

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "600", "800"],
  display: "swap",
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "ALPHA PRJCT",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="it" className={montserrat.variable}>
      <body>{children}</body>
    </html>
  );
}
