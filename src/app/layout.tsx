import type { Metadata } from "next";
import { Anton, Inter } from "next/font/google";
import { LanguageProvider } from "@/lib/i18n/language-context";
import "leaflet/dist/leaflet.css";
import "./globals.css";

const display = Anton({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
});

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bacchi — je persoonlijke sommelier",
  description:
    "Bacchi helpt je de wijn te vinden die je echt lekker vindt. Geen tijd, geld of smaak meer verspillen.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="nl"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bacchi-cream text-bacchi-ink">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
