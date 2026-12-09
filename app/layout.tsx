import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible_Next, Kalam, Rozha_One } from "next/font/google";
import { headers } from "next/headers";
import { profile } from "@/data/profile";
import { Rail } from "@/components/room/Rail";
import { Bar } from "@/components/room/Bar";
import { Dealer } from "@/components/dealer/Dealer";
import "./globals.css";

const rozha = Rozha_One({ weight: "400", subsets: ["latin"], variable: "--font-rozha", display: "swap" });
const kalam = Kalam({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-kalam", display: "swap" });
const atkinson = Atkinson_Hyperlegible_Next({ subsets: ["latin"], variable: "--font-atkinson", display: "swap" });

const description =
  "Soham Choulwar: AI engineer (Qualcomm, Bayer, Walnutech), BS+MS Computer Science at ASU. Hold'em, chess, pickleball, and paradoxes.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title: { default: `${profile.name} · AI engineer`, template: `%s · ${profile.name}` },
  description,
  authors: [{ name: profile.name }],
  creator: profile.name,
  openGraph: { type: "website", locale: "en_US", url: profile.url, title: profile.name, description, siteName: profile.name },
  twitter: { card: "summary_large_image", title: profile.name, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#123a2b" };

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // Reading the request makes every page render per request, so the proxy's CSP nonce is applied.
  await headers();
  return (
    <html lang="en" className={`${rozha.variable} ${kalam.variable} ${atkinson.variable}`}>
      <body className="min-h-screen">
        <a
          href="#main"
          className="sr-only z-50 rounded-md bg-card px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Rail />
        <main id="main">{children}</main>
        <Bar />
        <Dealer />
      </body>
    </html>
  );
}
