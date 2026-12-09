import type { Metadata } from "next";
import { getPathname } from "@/i18n/navigation";
import { routing, type AppLocale } from "@/i18n/routing";

/**
 * URL pública do site. Defina NEXT_PUBLIC_SITE_URL com o domínio final;
 * na Vercel, sem ela, usa o domínio de produção do projeto.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

export const OG_LOCALES: Record<AppLocale, string> = {
  pt: "pt_BR",
  es: "es_ES",
  en: "en_US",
};

export const toAppLocale = (locale: string): AppLocale =>
  (routing.locales as readonly string[]).includes(locale)
    ? (locale as AppLocale)
    : routing.defaultLocale;

/** Caminho localizado respeitando o localePrefix "as-needed" (pt sem prefixo). */
export const localizedPath = (href: string, locale: AppLocale) =>
  getPathname({ locale, href });

export function alternatesFor(href: string, locale: AppLocale): Metadata["alternates"] {
  const languages: Record<string, string> = {};
  for (const l of routing.locales) languages[l] = localizedPath(href, l);
  languages["x-default"] = localizedPath(href, routing.defaultLocale);

  return { canonical: localizedPath(href, locale), languages };
}

export function pageMetadata({
  locale,
  href,
  title,
  description,
}: {
  locale: AppLocale;
  href: string;
  title: string;
  description: string;
}): Metadata {
  // Um openGraph definido na página substitui o do segmento pai, inclusive a
  // imagem de app/[locale]/opengraph-image. Por isso a imagem vai explícita.
  const image = {
    url: `/${locale}/opengraph-image`,
    width: 1200,
    height: 630,
    alt: "Kevin Pizarro — Portfolio",
  };

  return {
    title,
    description,
    alternates: alternatesFor(href, locale),
    openGraph: {
      title,
      description,
      type: "website",
      siteName: "Kevin Pizarro",
      locale: OG_LOCALES[locale],
      url: localizedPath(href, locale),
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
