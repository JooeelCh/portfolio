import { NextIntlClientProvider } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { routing } from "@/i18n/routing";
import {Bitcount_Single ,Geist, Geist_Mono} from "next/font/google"
import Navbar from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import ThemeProvider from "@/components/layout/theme-provider";
import ThemeRestore from "@/components/layout/theme-restore";
import { Toaster } from "@/components/ui/sonner";
import Backdrop from "@/components/layout/backdrop";
import HashScroll from "@/components/layout/hash-scroll";
import { siteUrl } from "@/lib/site";
import { heroContent } from "@/content/hero";
import "../globals.css";

const bitcount = Bitcount_Single({ subsets: ["latin"], variable: "--font-bitcount", display: "swap" })
const geistSans = Geist({ subsets: ["latin"], variable: "--font-geist-sans", display: "swap" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" })

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    metadataBase: new URL(siteUrl),
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: `/${locale}`,
      languages: Object.fromEntries(routing.locales.map((l) => [l, `/${l}`])),
    },
    openGraph: {
      type: "website",
      url: `/${locale}`,
      locale,
      title: t("title"),
      description: t("description"),
    },
    twitter: { card: "summary_large_image" },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale()
  const t = await getTranslations({ locale, namespace: "About.card.rows" })

  // Datos estructurados para buscadores.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: heroContent.name,
    jobTitle: t("role.value"),
    url: `${siteUrl}/${locale}`,
    image: `${siteUrl}${heroContent.photo}`,
    sameAs: [heroContent.social.github, heroContent.social.linkedin],
  }

  return (
    <html lang={locale} suppressHydrationWarning className={`${bitcount.variable} ${geistSans.variable} ${geistMono.variable} scroll-smooth`} data-scroll-behavior="smooth">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <ThemeRestore />
          <HashScroll />
          <Backdrop />
          <Toaster />
          <NextIntlClientProvider>
            <Navbar />
            {children}
            <Footer />
          </NextIntlClientProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}