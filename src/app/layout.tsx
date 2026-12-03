import type { Metadata, Viewport } from "next";
import { Inter, Overpass, Instrument_Serif } from "next/font/google";
import { CityProvider } from "@/components/City";
import { Nav } from "@/components/Nav";
import { SmoothScroll } from "@/components/SmoothScroll";
import { profile } from "@/lib/data";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const overpass = Overpass({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-sign", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif", display: "swap" });

export const metadata: Metadata = {
  title: { default: `${profile.name} — Graphic Designer`, template: `%s · ${profile.name}` },
  description:
    "Portfolio of Nivas M, graphic designer: social media design, logo and brand identity, packaging and photography. Set over a live 3D New York you can drive through.",
  openGraph: {
    title: `${profile.name} — Graphic Designer`,
    description: "Social media design, branding, packaging and photography.",
    type: "website",
    images: ["https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/1be837254107605.Y3JvcCw5NTg5LDc1MDEsMTg3NSww.jpg"],
  },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = { themeColor: "#0a0b0d", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${overpass.variable} ${serif.variable}`}>
      <body>
        <CityProvider>
          <SmoothScroll />
          <div className="site">
            <Nav />
            {children}
          </div>
        </CityProvider>
      </body>
    </html>
  );
}
