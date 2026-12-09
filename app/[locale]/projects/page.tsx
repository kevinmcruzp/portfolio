import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import ProjectsView from "./ProjectsView";
import { pageMetadata, toAppLocale } from "../../lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = toAppLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "meta" });

  return pageMetadata({
    locale,
    href: "/projects",
    title: t("projects_title"),
    description: t("projects_description"),
  });
}

export default async function ProjectsPage({ params }: Props) {
  setRequestLocale(toAppLocale((await params).locale));
  return <ProjectsView />;
}
