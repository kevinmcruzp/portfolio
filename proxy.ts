import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // opengraph-image fica fora do proxy: a URL gerada (/pt/opengraph-image)
  // seria redirecionada pelo localePrefix "as-needed", e crawlers de preview
  // (WhatsApp, LinkedIn) nem sempre seguem redirect em imagens.
  matcher: ["/((?!_next|_vercel|.*opengraph-image|.*\\..*).*)"],
};
