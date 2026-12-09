import {
  SiAmazonaws,
  SiBootstrap,
  SiCelery,
  SiCsharp,
  SiCss3,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiFlutter,
  SiGit,
  SiGithub,
  SiGo,
  SiGrafana,
  SiHtml5,
  SiJavascript,
  SiJenkins,
  SiJira,
  SiMicrosoftazure,
  SiMongodb,
  SiMysql,
  SiNeo4J,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenjdk,
  SiPostman,
  SiPython,
  SiReact,
  SiRedis,
  SiSwagger,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

function SqlIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <ellipse cx="12" cy="7" rx="7" ry="3" />
      <path d="M5 7v5c0 1.7 3.1 3 7 3s7-1.3 7-3V7" />
      <path d="M5 12v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5" />
    </svg>
  );
}

function DotNetIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M6.5 17.5V6.5H9l6 8.1V6.5h2.5v11H15l-6-8.1v8.1H6.5z"
      />
    </svg>
  );
}

function ApiIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M8 8 4 12l4 4" />
      <path d="m16 8 4 4-4 4" />
      <path d="m13 6-2 12" />
    </svg>
  );
}

const ICONS = {
  Java: SiOpenjdk,
  Python: SiPython,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  "C#": SiCsharp,
  SQL: SqlIcon,
  "React.js": SiReact,
  React: SiReact,
  HTML: SiHtml5,
  CSS: SiCss3,
  "Tailwind CSS": SiTailwindcss,
  Bootstrap: SiBootstrap,
  FastAPI: SiFastapi,
  "Node.js": SiNodedotjs,
  "Express.js": SiExpress,
  ".NET": DotNetIcon,
  "REST APIs": ApiIcon,
  MongoDB: SiMongodb,
  MySQL: SiMysql,
  Redis: SiRedis,
  Neo4j: SiNeo4J,
  Docker: SiDocker,
  Jenkins: SiJenkins,
  Git: SiGit,
  GitHub: SiGithub,
  Postman: SiPostman,
  Swagger: SiSwagger,
  AWS: SiAmazonaws,
  Azure: SiMicrosoftazure,
  "Azure AI": SiMicrosoftazure,
  Grafana: SiGrafana,
  Jira: SiJira,
  Go: SiGo,
  "Next.js": SiNextdotjs,
  Flutter: SiFlutter,
  Celery: SiCelery,
};

export default function TechIcon({ name, className = "h-4 w-4" }) {
  const Icon = ICONS[name];
  if (!Icon) return null;
  return <Icon className={className} aria-hidden="true" />;
}

export function TechList({ items, className = "" }) {
  if (!items?.length) return null;

  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((item) => (
        <li
          key={item}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-slate-200 transition duration-200 hover:border-cyan-300/40 hover:text-white"
        >
          <TechIcon name={item} className="h-3.5 w-3.5 text-cyan-200" />
          {item}
        </li>
      ))}
    </ul>
  );
}
