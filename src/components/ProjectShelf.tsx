import { useRef, useState, type CSSProperties, type MouseEvent } from "react";
import Link from "next/link";
import styles from "./ProjectShelf.module.css";

type Project = { id: string; name: string; desc: string; image?: string; video?: string; link?: string };
type BookKind = "product" | "skill" | "demo";
const books: Record<string, [string, string, string, BookKind]> = {
  "01": ["家居营销", "Home staging", "book-otters-home.webp", "product"],
  "02": ["需求澄清", "Clarifying intent", "book-grill.webp", "skill"],
  "03": ["跨境直播", "Live commerce", "book-pilive.webp", "product"],
  "04": ["个人知识管理", "Personal knowledge", "book-learning.webp", "product"],
  "05": ["游戏化番茄钟", "Focus timer", "book-focus.webp", "demo"],
};

function projectText(text: string) {
  return text.split(/(Grill Me Light|Matt Pocock|Grill Me|AI Skill)/gi).map((part, index) =>
    index % 2 ? <span key={index} className={styles.name}>{part}</span> : part
  );
}

export default function ProjectShelf({ projects, english }: { projects: Project[]; english: boolean }) {
  const [active, select] = useState<string | null>(null);
  const touch = useRef(false);
  const current = projects.find(project => project.id === active);
  const intro = english
    ? "In grad school, my teammates and I built Otter’s Home for home furnishing marketing and PiLive for cross-border livestreaming. I also take part in hackathons. Recently, I open-sourced Grill Me Light, a small tool that asks follow-up questions when a requirement is still unclear."
    : "读研期间，我和伙伴一起做了獭獭搭家和 PiLive，一个做家居营销，一个做跨境直播。我自己也打黑客松，最近还开源了一个叫 Grill Me Light 的小工具，专门用来追问那些还没想清楚的需求。";
  return (
    <section id="projects" aria-labelledby="project-library-title" className={`${styles.section} px-5 py-20 md:px-10 md:py-28 lg:px-[6vw]`}>
      <div className={styles.shelf} lang={english ? "en" : "zh-CN"}
        onPointerLeave={e => { if (e.pointerType === "mouse") select(null); }}
        onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) select(null); }}>
        <header className="col-span-full border-t border-current/20 pt-6">
          <span className="story-label text-[#345a49]">PROJECTS / LIBRARY</span>
          <h2 className="story-serif mt-5 max-w-4xl text-5xl tracking-[-.05em] md:text-7xl" id="project-library-title">{english ? "Project library" : "项目书库"}</h2>
        </header>
        <div className={styles.textColumn}>
          {current ? (
            <figure className={styles.preview} key={current.id} data-portrait={current.id === "02"}>
              <figcaption><h3>{current.name}</h3><p>{projectText(current.desc)}</p></figcaption>
              <div className={styles.media}>
                {current.video ? <video src={current.video} autoPlay muted loop playsInline controls />
                  : <img src={current.id === "01" ? "/assets/otters-shelf-preview.webp" : current.image} alt={current.name} />}
              </div>
            </figure>
          ) : <p className={styles.intro}>{projectText(intro)}</p>}
        </div>
        <div className={styles.collection}>
          <div className={styles.row}>{projects.map((project, index) => {
            const [cn, en, artwork, kind] = books[project.id];
            const open = active === project.id;
            const title = english ? en : cn;
            const faces = <><span className={styles.spine}>{title}</span><span className={styles.cover}>{project.name}</span></>;
            const props = {
              className: styles.book,
              "aria-label": project.name + " · " + title + " · " + kind,
              onFocus: () => { if (!touch.current) select(project.id); },
              onPointerDown: (e: React.PointerEvent) => { touch.current = e.pointerType !== "mouse"; },
              onClick: (e: MouseEvent) => {
                if (touch.current && !open && e.detail > 0) e.preventDefault();
                else if (project.link?.startsWith("/")) sessionStorage.setItem("portfolioSkipIntro", "1");
                select(project.id);
                touch.current = false;
              },
            };
            return <div key={project.id} className={styles.slot} data-open={open} data-display={!current && index === 0}
              style={{ "--art": `url(/assets/${artwork})` } as CSSProperties}
              onPointerEnter={e => { if (e.pointerType === "mouse") select(project.id); }}>
              <span className={styles.kind} lang="en" aria-hidden="true">
                {kind}
                <svg viewBox="0 0 22 34" preserveAspectRatio="none" fill="none">
                  <path d="M4 2 C4 12 15 16 16 30 M11 25 L16 31 L19 24" />
                </svg>
              </span>
              {project.link ? <Link {...props} href={project.link} target={project.link.startsWith("https:") ? "_blank" : undefined}>{faces}</Link>
                : <button type="button" {...props}>{faces}</button>}
            </div>;
          })}</div>
          <p className={styles.hint}><span aria-hidden="true">↗</span> {english ? "Pick a book to explore a project" : "选一本书，看看项目"}</p>
        </div>
      </div>
    </section>
  );
}
