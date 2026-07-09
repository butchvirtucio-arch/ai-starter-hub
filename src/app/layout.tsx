import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import { MobileTabBar } from "@/components/MobileTabBar";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { site } from "@/data/site";
import { ModeProvider } from "@/lib/mode";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} — Learn AI. Apply it to your business.`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  metadataBase: new URL(site.url),
  openGraph: {
    title: site.name,
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: site.locale,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${figtree.variable} ${bricolage.variable} h-full antialiased`}
    >
      <body className="atmosphere flex min-h-full flex-col font-sans text-ink">
        <ModeProvider>
          <SiteHeader />
          <main className="mobile-safe-bottom flex-1">{children}</main>
          <SiteFooter />
          <MobileTabBar />
        </ModeProvider>
      </body>
    </html>
  );
}
