import { useTranslations } from "next-intl";
import { ArrowLeft } from "lucide-react";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("not_found");

  return (
    <main className="relative min-h-screen flex items-center justify-center bg-nordic-void text-nordic-parchment px-6">
      <div className="relative z-10 text-center max-w-lg">
        <span className="inline-block text-xs font-mono tracking-[0.3em] text-nordic-bronze uppercase mb-8 border border-nordic-bronze/40 px-3 py-1">
          404
        </span>
        <h1 className="text-5xl md:text-6xl font-display font-bold text-nordic-gold mb-6">
          {t("title")}
        </h1>
        <p className="text-nordic-parchment/60 leading-relaxed mb-12">{t("description")}</p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-8 py-4 border border-nordic-bronze text-nordic-gold font-serif tracking-widest hover:bg-nordic-gold/10 transition-colors text-sm uppercase"
        >
          <ArrowLeft size={16} aria-hidden /> {t("back")}
        </Link>
      </div>
    </main>
  );
}
