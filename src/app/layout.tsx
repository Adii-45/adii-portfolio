import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Caveat, Fragment_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { PageTransitionProvider } from "@/components/motion/PageTransition";
import { Cursor } from "@/components/motion/Cursor";
import { PauseOffscreen } from "@/components/motion/PauseOffscreen";
import { Preloader, preloadScript } from "@/components/motion/Preloader";
import { Header } from "@/components/layout/Header";
import { site } from "@/content/site";
import { themeScript } from "@/components/ui/ThemeToggle";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  axes: ["opsz"],
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

const fragment = Fragment_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-fragment",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s — ${site.first}`,
  },
  description: site.description,
  openGraph: {
    title: `${site.name} — ${site.role}`,
    description: site.description,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#F6F5F1",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bricolage.variable} ${caveat.variable} ${fragment.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: preloadScript }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
          Skip to content
        </a>
        <SmoothScroll>
          <PageTransitionProvider>
            <div id="top" className="overflow-x-clip">
              <Header />
              <main id="main">{children}</main>
            </div>
            <Cursor />
            <PauseOffscreen />
            <Preloader />
          </PageTransitionProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
