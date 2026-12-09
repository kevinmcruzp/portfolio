import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import AboutView from "./AboutView";
import { pageMetadata, toAppLocale } from "../../lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = toAppLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "meta" });

  return pageMetadata({
    locale,
    href: "/about",
    title: t("about_title"),
    description: t("about_description"),
  });
}

export default async function AboutPage({ params }: Props) {
  setRequestLocale(toAppLocale((await params).locale));
  return <AboutView />;
}
