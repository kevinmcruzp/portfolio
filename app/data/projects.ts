import { StaticImageData } from "next/image";
import Podcastr from "../../public/Podcastr.png";
import MessageImg from "../../public/Message.png";
import Dashadmin from "../../public/Dashadmin.png";
import RedditClone from "../../public/RedditClone.png";
import DragAndDrop from "../../public/DragAndDrop.png";
import Moveit from "../../public/Moveit.png";
import Brazuca from "../../public/brazuca.jpeg";
import FinanceControl from "../../public/financeControl.jpeg";

/**
 * Dados estruturais de cada projeto. Os textos (descrição e estudo de caso)
 * ficam em messages/*.json, em projects_data.<key>, para existirem nos 3 idiomas:
 *
 *   desc       resumo de 1 a 2 frases (cards e meta description)
 *   context    onde e para quem o projeto existiu
 *   problem    o desafio ou a dor que ele resolve
 *   role       o que você fez, com escopo e responsabilidade
 *   decisions  lista de decisões técnicas e o porquê de cada uma
 *   results    lista de resultados, de preferência com números
 *
 * Todos opcionais: a página do projeto só mostra as seções que existirem.
 */
export type Project = {
  /** Também é o slug da URL: /projects/<key> */
  key: string;
  title: string;
  tags: string[];
  img: StaticImageData | null;
  alt: string;
  /** Demo online */
  href?: string;
  /** Código-fonte público */
  repo?: string;
  /** Ano ou período, ex.: "2024" ou "2023 – 2024" */
  year?: string;
  featured?: boolean;
  /**
   * Trabalho sob NDA: sem demo, sem código e sem prints reais. A página mostra
   * um aviso de confidencialidade e foca no problema, nas decisões e no resultado.
   */
  confidential?: boolean;
};

export const PROJECTS: Project[] = [
  {
    key: "finance-control",
    title: "Finance Control",
    tags: ["React", "TypeScript", "Styled Components"],
    img: FinanceControl,
    alt: "Finance Control",
    href: "https://dtmoney-finance-control-reactjs.vercel.app",
    featured: true,
  },
  {
    key: "dash-admin",
    title: "Dashadmin",
    tags: ["Next.js", "ChakraUI"],
    img: Dashadmin,
    alt: "Dashadmin",
    href: "https://dashadmin-zeta.vercel.app/",
    featured: true,
  },
  {
    key: "messages",
    title: "Messages",
    tags: ["React", "TypeScript", "Sass", "Socket.io"],
    img: MessageImg,
    alt: "Messages",
    href: "https://dowhile-messages-reactjs.vercel.app/",
    featured: true,
  },
  {
    key: "brazuca",
    title: "Brazuca",
    tags: ["Next.js", "Tailwind", "TypeScript"],
    img: Brazuca,
    alt: "Brazuca",
    href: "https://brazucas-front.vercel.app",
  },
  {
    key: "podcast",
    title: "Podcastr",
    tags: ["Next.js", "ChakraUI"],
    img: Podcastr,
    alt: "Podcastr",
    href: "https://podcastr-next-kevinmcruzp.vercel.app/",
  },
  {
    key: "reddit-clone",
    title: "Reddit Clone",
    tags: ["Next.js", "ChakraUI", "Firebase"],
    img: RedditClone,
    alt: "Reddit Clone",
    href: "https://reddit-clone-nextjs-firebase-gamma.vercel.app/",
  },
  {
    key: "drag-and-drop",
    title: "Drag and Drop",
    tags: ["Next.js", "Tailwind"],
    img: DragAndDrop,
    alt: "Drag and Drop",
    href: "https://drag-and-drop-nextjs-teal.vercel.app/",
  },
  {
    key: "move-it",
    title: "MoveIt",
    tags: ["Next.js", "ChakraUI"],
    img: Moveit,
    alt: "MoveIt",
    href: "https://moveit-kevinmcruzp.vercel.app/",
  },
];

export const getProject = (key: string) => PROJECTS.find((p) => p.key === key);
