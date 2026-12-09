import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import HomeView from "./HomeView";
import photo from "../../public/photo.jpg";
import { SOCIAL_LINKS } from "../data/socials";
import { SITE_URL, localizedPath, pageMetadata, toAppLocale } from "../lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = toAppLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "meta" });

  return pageMetadata({ locale, href: "/", title: t("title"), description: t("description") });
}

export default async function HomePage({ params }: Props) {
  const locale = toAppLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations({ locale });

  // Dados estruturados para o Google entender quem é a pessoa do site
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Kevin Pizarro",
    jobTitle: t("hero.badge"),
    description: t("meta.description"),
    url: `${SITE_URL}${localizedPath("/", locale)}`,
    image: `${SITE_URL}${photo.src}`,
    worksFor: { "@type": "Organization", name: "Aceno Tecnologia" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "INACAP" },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Londrina",
      addressRegion: "PR",
      addressCountry: "BR",
    },
    knowsLanguage: ["pt", "es", "en"],
    sameAs: SOCIAL_LINKS.map((link) => link.href),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <HomeView />
    </>
  );
}
