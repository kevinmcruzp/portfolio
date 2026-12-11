import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft, ArrowRight, Code, ExternalLink, Lock } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { SnowFall } from "../../../components/Snowfall";
import { TorchEffect } from "../../../components/ui/animation/TorchEffect";
import { LanguageSwitcher } from "../../../components/LanguageSwitcher";
import { PROJECTS, getProject } from "../../../data/projects";
import { pageMetadata, toAppLocale } from "../../../lib/seo";

type Props = { params: Promise<{ locale: string; slug: string }> };

// Só existem as páginas dos projetos cadastrados; qualquer outro slug é 404
export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.key }));
}

/** Textos do estudo de caso em projects_data.<key>. Tudo opcional. */
async function getCaseStudy(locale: AppLocale, key: string) {
  const t = await getTranslations({ locale, namespace: "projects_data" });
  // t.raw: o texto entra como está, sem interpretar chaves {} como ICU
  const text = (field: string) =>
    t.has(`${key}.${field}`) ? (t.raw(`${key}.${field}`) as string) : undefined;
  const list = (field: string) =>
    t.has(`${key}.${field}`) ? (t.raw(`${key}.${field}`) as string[]) : [];

  return {
    desc: text("desc"),
    context: text("context"),
    problem: text("problem"),
    role: text("role"),
    decisions: list("decisions"),
    results: list("results"),
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale = toAppLocale(rawLocale);
  const project = getProject(slug);
  if (!project) return {};

  const caseStudy = await getCaseStudy(locale, project.key);
  const t = await getTranslations({ locale, namespace: "meta" });

  return pageMetadata({
    locale,
    href: `/projects/${project.key}`,
    title: `${project.title} — Kevin Pizarro`,
    description: caseStudy.desc ?? t("projects_description"),
  });
}

export default async function ProjectPage({ params }: Props) {
  const { locale: rawLocale, slug } = await params;
  const locale = toAppLocale(rawLocale);
  setRequestLocale(locale);

  const project = getProject(slug);
  if (!project) notFound();

  const t = await getTranslations({ locale, namespace: "case_study" });
  const caseStudy = await getCaseStudy(locale, project.key);
  const index = PROJECTS.indexOf(project);
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  const proseSections = [
    { id: "context", title: t("context"), body: caseStudy.context },
    { id: "problem", title: t("problem"), body: caseStudy.problem },
    { id: "role", title: t("role"), body: caseStudy.role },
  ].filter((section) => section.body);

  const listSections = [
    { id: "decisions", title: t("decisions"), items: caseStudy.decisions },
    { id: "results", title: t("results"), items: caseStudy.results },
  ].filter((section) => section.items.length > 0);

  return (
    <main className="relative min-h-screen bg-nordic-void text-nordic-parchment overflow-x-hidden">
      <SnowFall />
      <TorchEffect />
      <LanguageSwitcher />

      <article className="relative z-10 max-w-4xl mx-auto px-6 py-20">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-nordic-parchment/50 hover:text-nordic-gold transition-colors text-sm tracking-widest uppercase font-serif mb-12"
        >
          <ArrowLeft size={16} aria-hidden /> {t("back")}
        </Link>

        {/* Cabeçalho */}
        <header className="mb-12">
          <div className="flex flex-wrap items-center gap-4 mb-5 text-xs font-mono tracking-[0.3em] uppercase">
            <span className="text-nordic-bronze">{String(index + 1).padStart(2, "0")}</span>
            {project.year && <span className="text-nordic-parchment/40">{project.year}</span>}
            {project.confidential && (
              <span className="inline-flex items-center gap-1.5 border border-nordic-bronze/40 px-2 py-0.5 text-nordic-bronze">
                <Lock size={12} aria-hidden /> {t("confidential")}
              </span>
            )}
          </div>

          <h1 className="text-5xl md:text-6xl font-display font-bold text-nordic-gold leading-tight mb-6">
            {project.title}
          </h1>

          {caseStudy.desc && (
            <p className="text-lg text-nordic-parchment/70 leading-relaxed border-l-4 border-nordic-gold/30 pl-6 max-w-2xl">
              {caseStudy.desc}
            </p>
          )}

          {(project.href || project.repo) && (
            <div className="flex flex-wrap gap-4 mt-8">
              {project.href && (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-nordic-bronze text-white font-serif tracking-widest hover:bg-white hover:text-nordic-wood transition-colors text-sm uppercase"
                >
                  {t("live")} <ExternalLink size={14} aria-hidden />
                </a>
              )}
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-nordic-iron text-stone-400 font-serif tracking-widest hover:border-nordic-gold hover:text-nordic-gold transition-colors text-sm uppercase"
                >
                  <Code size={14} aria-hidden /> {t("repo")}
                </a>
              )}
            </div>
          )}
        </header>

        {/* Capa: print do projeto ou, se confidencial/sem imagem, uma capa neutra */}
        <div className="relative aspect-video overflow-hidden border border-nordic-parchment/10 bg-nordic-wood/30 mb-16">
          {project.img ? (
            <Image
              src={project.img}
              alt={project.alt}
              fill
              priority
              sizes="(min-width: 896px) 848px, 100vw"
              className="object-cover"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="absolute inset-8 border border-nordic-gold/10" />
              <span className="font-display text-8xl font-bold text-nordic-iron/15 select-none" aria-hidden>
                {project.title.charAt(0)}
              </span>
            </div>
          )}
          <div className="absolute inset-0 bg-linear-to-t from-nordic-void/60 to-transparent pointer-events-none" />
        </div>

        {project.confidential && (
          <p className="flex gap-3 text-sm text-nordic-parchment/50 leading-relaxed border border-nordic-parchment/10 p-5 mb-12">
            <Lock size={16} className="text-nordic-bronze shrink-0 mt-0.5" aria-hidden />
            {t("confidential_note")}
          </p>
        )}

        {/* Estudo de caso: só as seções preenchidas */}
        {proseSections.map((section) => (
          <section
            key={section.id}
            className="grid md:grid-cols-[12rem_1fr] gap-4 md:gap-12 py-10 border-t border-nordic-parchment/10"
          >
            <h2 className="text-xs font-mono tracking-[0.3em] text-nordic-bronze uppercase pt-1">{section.title}</h2>
            <p className="text-nordic-parchment/75 leading-relaxed">{section.body}</p>
          </section>
        ))}

        {listSections.map((section) => (
          <section
            key={section.id}
            className="grid md:grid-cols-[12rem_1fr] gap-4 md:gap-12 py-10 border-t border-nordic-parchment/10"
          >
            <h2 className="text-xs font-mono tracking-[0.3em] text-nordic-bronze uppercase pt-1">{section.title}</h2>
            <ul className="space-y-4">
              {section.items.map((item) => (
                <li key={item} className="flex gap-4 text-nordic-parchment/75 leading-relaxed">
                  <span className="mt-2.5 w-1.5 h-1.5 rotate-45 bg-nordic-gold/70 shrink-0" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section className="grid md:grid-cols-[12rem_1fr] gap-4 md:gap-12 py-10 border-t border-nordic-parchment/10">
          <h2 className="text-xs font-mono tracking-[0.3em] text-nordic-bronze uppercase pt-1">{t("stack")}</h2>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-nordic-void border border-nordic-parchment/15 text-xs text-nordic-gold/80 font-mono"
              >
                {tag}
              </span>
            ))}
          </div>
        </section>

        {/* Próximo projeto */}
        {next.key !== project.key && (
          <Link
            href={`/projects/${next.key}`}
            className="group mt-16 flex items-center justify-between gap-6 border-t border-nordic-gold/20 pt-10"
          >
            <span>
              <span className="block text-xs font-mono tracking-[0.3em] text-nordic-bronze uppercase mb-2">
                {t("next")}
              </span>
              <span className="font-display text-3xl text-nordic-gold group-hover:text-white transition-colors">
                {next.title}
              </span>
            </span>
            <ArrowRight
              size={28}
              className="text-nordic-gold group-hover:translate-x-2 transition-transform"
              aria-hidden
            />
          </Link>
        )}
      </article>
    </main>
  );
}
