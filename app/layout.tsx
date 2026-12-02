import type { Metadata } from "next";
import { Schibsted_Grotesk, Caveat, Reenie_Beanie, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { LangProvider } from "@/lib/lang-context";
import { ThemeProvider } from "@/lib/theme-context";
import SiteHeader from "@/components/SiteHeader";

const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

const reenie = Reenie_Beanie({
  variable: "--font-reenie",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Meet the work of Yaya · Yayang Rahmadina, UI/UX Designer",
  description:
    "Yayang Rahmadina designs interfaces for systems that refuse to be simple — fleet dashboards, data platforms, and public sector tools.",
  openGraph: {
    title: "Yayang Rahmadina — UI/UX Designer",
    description:
      "Yayang Rahmadina designs interfaces for systems that refuse to be simple — fleet dashboards, data platforms, and public sector tools.",
    type: "website",
  },
};

// Runs before paint to avoid a light/dark flash on first load.
const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem('yaya-theme');
    var theme = stored === 'light' || stored === 'dark'
      ? stored
      : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${schibsted.variable} ${caveat.variable} ${reenie.variable} ${instrument.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen antialiased" suppressHydrationWarning>
        <ThemeProvider>
          <LangProvider>
            <div className="ambient-bg" aria-hidden="true" />
            <SiteHeader />
            <div className="relative z-[1]">{children}</div>
          </LangProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
