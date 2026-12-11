import type { Metadata } from "next";
import { Inter, Cinzel, Cinzel_Decorative } from "next/font/google";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { MotionProvider } from "../components/MotionProvider";
import { GateScript } from "../components/GateScript";
import { SITE_URL, OG_LOCALES, toAppLocale } from "../lib/seo";
import "../globals.css";

// Inter: texto corrido · Cinzel: títulos e rótulos · Cinzel Decorative: títulos principais
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const cinzel = Cinzel({ subsets: ["latin"], variable: "--font-cinzel" });
const cinzelDecorative = Cinzel_Decorative({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-cinzel-decorative",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = toAppLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "meta" });

  // Padrões do site. Cada página define title, description, canonical e hreflang.
  return {
    metadataBase: new URL(SITE_URL),
    title: t("title"),
    description: t("description"),
    openGraph: {
      title: t("title"),
      description: t("description"),
      type: "website",
      siteName: "Kevin Pizarro",
      locale: OG_LOCALES[locale],
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    // suppressHydrationWarning: o GateScript pode marcar data-gate no <html> antes da hidratação.
    // As variáveis de fonte ficam no <html> para o Tailwind (font-sans/serif/display) enxergá-las.
    <html
      lang={locale}
      className={`${inter.variable} ${cinzel.variable} ${cinzelDecorative.variable} motion-safe:scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="bg-slate-950 text-slate-200 antialiased overflow-x-hidden">
        <GateScript />
        <div className="fixed inset-0 z-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        <NextIntlClientProvider messages={messages}>
          <MotionProvider>{children}</MotionProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
