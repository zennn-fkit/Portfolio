import type { Metadata } from "next";
import {
  Hanken_Grotesk,
  Instrument_Serif,
  Red_Hat_Mono,
} from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/components/LanguageProvider";
import { cvData } from "@/data/cv";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument-serif",
});

const hankenGrotesk = Hanken_Grotesk({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-hanken-grotesk",
});

const redHatMono = Red_Hat_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-red-hat-mono",
});

export const metadata: Metadata = {
  title: `${cvData.profile.fullName} | Personal Digital CV`,
  description:
    "Personal Digital CV and portfolio of Tyo Sadira Zahir, Telecommunication Engineering student specializing in IoT monitoring, networking, DevOps, and automation.",
  openGraph: {
    title: `${cvData.profile.fullName} | Personal Digital CV`,
    description:
      "Telecommunication Engineering student portfolio and interactive digital curriculum vitae.",
    type: "website",
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('digital-cv-theme');
    var theme = saved === 'dark' ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
  } catch (e) {
    document.documentElement.dataset.theme = 'light';
  }
  try {
    var savedLang = localStorage.getItem('digital-cv-lang');
    var lang = savedLang === 'id' ? 'id' : 'en';
    document.documentElement.dataset.lang = lang;
    document.documentElement.lang = lang;
  } catch (e) {
    document.documentElement.dataset.lang = 'en';
    document.documentElement.lang = 'en';
  }
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${instrumentSerif.variable} ${hankenGrotesk.variable} ${redHatMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
