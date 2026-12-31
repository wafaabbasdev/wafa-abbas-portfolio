import { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import {
  FiCopy,
  FiUser,
  FiMessageSquare,
  FiTag,
  FiDownload,
  FiArrowRight,
  FiMail,
  FiPhone,
  FiX,
  FiMenu,
  FiCode,
  FiCpu,
  FiDatabase,
  FiLayers,
  FiTool,
  FiSend,
  FiFileText,
  FiChevronDown,
  FiArrowUp,
  FiShield,
  FiActivity,
  FiShoppingBag,
  FiMusic,
  FiCloud,
  FiSun,
  FiClock,
  FiHome,
  FiPackage,
} from "react-icons/fi";
import { VscVscode } from "react-icons/vsc";
import { FaJava, FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import {
  SiReact,
  SiHtml5,
  SiCss,
  SiJavascript,
  SiCplusplus,
  SiC,
  SiMysql,
  SiFirebase,
  SiTailwindcss,
  SiExpress,
  SiVite,
  SiVercel,
  SiFigma,
  SiN8N,
  SiPython,
  SiTypescript,
  SiNodedotjs,
  SiMongodb,
  SiNextdotjs,
  SiGit,
} from "react-icons/si";
import "./style.css";
import "./cinema.css";
import "./final.css";
import "./polish.css";
import "./v10.css";
import "./v12.css";
import { Approach } from "./Approach";
import { FiCalendar, FiMapPin, FiBookOpen, FiAward } from "react-icons/fi";
import { FaUniversity, FaGraduationCap } from "react-icons/fa";
import media from "./projects.json";
const pages = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Approach",
  "Education",
  "Contact",
];
const email = "wafamalik675@gmail.com",
  cv = "/Wafa-Abbas-CV.pdf",
  gmail = "https://mail.google.com/mail/?view=cm&fs=1&to=" + email;
const links = [
  ["View CV", cv, FiFileText],
  ["Download CV", cv, FiDownload],
  ["GitHub", "https://github.com/wafaabbasdev", FaGithub],
  ["LinkedIn", "https://www.linkedin.com/in/wafaabbasdev/", FaLinkedinIn],
  ["Gmail", gmail, FiMail],
  ["WhatsApp", "https://wa.me/923135364959", FaWhatsapp],
  ["Contact", "#contact", FiPhone],
] as const;
const skills = [
  ["Programming", FiCode, "JavaScript, TypeScript, Python, C, C++, Java, SQL"],
  [
    "Frontend",
    FiLayers,
    "React, Next.js, HTML5, CSS3, Tailwind CSS, responsive design",
  ],
  ["Backend", FiTool, "Node.js, Express.js, REST APIs"],
  ["Databases", FiDatabase, "MySQL, MongoDB, Firebase"],
  [
    "AI & ML",
    FiCpu,
    "Model training and evaluation, prompt engineering, AI automation, AI API integration",
  ],
  ["Tools", FiTool, "Git, GitHub, Vite, Vercel, n8n, VS Code, Figma"],
] as const;
const marks = [
  FiShoppingBag,
  FiShield,
  FiSun,
  FiMusic,
  FiCloud,
  FiClock,
  FiActivity,
  FiMessageSquare,
  FiHome,
  FiPackage,
];
const projects = media.map(
  (p, i) => [p.name, p.category, marks[i], p.summary, p.tags] as const,
);
function Social({ full = false }: { full?: boolean }) {
  return (
    <div className={full ? "quick" : "social"}>
      {links.map(([label, url, Icon], i) =>
        !full && [0, 1, 6].includes(i) ? null : (
          <a
            key={label}
            href={url}
            title={label}
            aria-label={label}
            download={i === 1 ? "Wafa-Abbas-CV.pdf" : undefined}
            target={i === 6 || i === 1 ? undefined : "_blank"}
            rel="noreferrer"
          >
            <Icon />
            {full && label}
          </a>
        ),
      )}
    </div>
  );
}
function Controls() {
  return (
    <div className="actions">
      <a className="primary" href="#projects">
        View projects <FiArrowRight />
      </a>
      <a className="outline" href={cv} download>
        <FiDownload /> Download CV
      </a>
    </div>
  );
}
const tech = [
  ["React", SiReact],
  ["HTML5", SiHtml5],
  ["CSS", SiCss],
  ["C++", SiCplusplus],
  ["Java", FaJava],
  ["Python", SiPython],
  ["JavaScript", SiJavascript],
  ["TypeScript", SiTypescript],
  ["Node.js", SiNodedotjs],
  ["MongoDB", SiMongodb],
  ["GitHub", FaGithub],
  ["MySQL", SiMysql],
  ["C", SiC],
  ["Git", SiGit],
  ["Next.js", SiNextdotjs],
  ["Firebase", SiFirebase],
  ["Tailwind", SiTailwindcss],
  ["Express", SiExpress],
  ["Figma", SiFigma],
  ["Vite", SiVite],
  ["Vercel", SiVercel],
  ["n8n", SiN8N],
  ["VS Code", VscVscode],
] as const;
function Copy({ value }: { value: string }) {
  const [msg, set] = useState("");
  return (
    <button
      className="copy"
      aria-label={"Copy " + value}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          set("Copied");
        } catch {
          set("Select text to copy");
        }
        setTimeout(() => set(""), 2000);
      }}
    >
      <FiCopy />
      <span role="status">{msg}</span>
    </button>
  );
}
function Contact() {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const query = new URLSearchParams({
          su: String(data.get("subject")),
          body:
            data.get("message") +
            "\n\n" +
            data.get("name") +
            "\n" +
            data.get("email"),
        });
        window.open(gmail + "&" + query, "_blank", "noopener,noreferrer");
      }}
    >
      <div className="form-title">
        <span>
          <FiMail />
        </span>
        <div>
          <h3>Send a message</h3>
          <p>Have a project or a role in mind? I’d love to hear from you.</p>
        </div>
      </div>
      {["Name", "Email", "Subject", "Message"].map((n, i) => {
        const Icon = [FiUser, FiMail, FiTag, FiMessageSquare][i];
        return (
          <label key={n}>
            <span className="reader">{n}</span>
            <span className="field-icon">
              <Icon aria-hidden />
            </span>
            {i === 3 ? (
              <textarea
                name="message"
                placeholder="Your message…"
                required
                maxLength={1200}
                rows={4}
              />
            ) : (
              <input
                required
                autoComplete={i === 0 ? "name" : i === 1 ? "email" : "off"}
                placeholder={["Your name", "Your email", "Subject"][i]}
                type={i === 1 ? "email" : "text"}
                name={n.toLowerCase()}
                maxLength={130}
              />
            )}
          </label>
        );
      })}
      <button className="primary">
        Open Gmail draft <FiSend />
      </button>
      <p>Review and send in Gmail.</p>
    </form>
  );
}
function BioText({ text }: { text: string }) {
  return (
    <p>
      {text.split(" ").map((word, i) => (
        <span key={i} style={{ "--word": i } as React.CSSProperties}>
          {word}{" "}
        </span>
      ))}
    </p>
  );
}
function initialLite() {
  if (typeof window === "undefined") return true;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
  try {
    const pref = localStorage.getItem("wa-lite");
    if (pref !== null) return pref === "1";
  } catch {
    /* storage disabled */
  }
  const device = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  return (
    !!device.connection?.saveData ||
    (innerWidth < 800 &&
      ((device.deviceMemory ?? 8) <= 2 || navigator.hardwareConcurrency <= 2))
  );
}
import { motion, orbit } from "./motion";
const roles = [
  [
    "Software Engineer",
    "I turn requirements into clear data models, interfaces and APIs.",
    FiCode,
  ],
  [
    "AI & ML Developer",
    "I build and evaluate models for tasks like detecting manipulated faces.",
    FiCpu,
  ],
  [
    "Full-Stack Developer",
    "I connect responsive React interfaces to backends and databases.",
    FiLayers,
  ],
] as const;
const education = [
  [
    "2025 – 2029 · Expected",
    "BS in Software Engineering",
    "Capital University of Science & Technology (CUST)",
    "Islamabad",
  ],
  [
    "2023 – 2025",
    "Intermediate in Computer Science",
    "Kallar Kahar Science College",
    "BISE Rawalpindi",
  ],
  [
    "2020 – 2022",
    "Matriculation in Science",
    "Career Foundation School, Chakwal",
    "BISE Rawalpindi",
  ],
];
function Stack({ lite }: { lite: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!lite) return orbit(ref.current!);
  }, [lite]);
  return (
    <section id="skills">
      <div className="universe">
        <div className="sky">
          <div className="skilltitle">
            <small>02 / Expertise</small>
            <h2>Technical skills</h2>
          </div>
          <div className="orb" key={String(lite)} ref={ref} aria-hidden>
            {tech.map(([label, Icon], i) => (
              <span
                key={label}
                style={
                  {
                    "--tile": [
                      "#bfe4e6",
                      "#f6ceb1",
                      "#d4ceef",
                      "#f5f1e6",
                      "#f6b9ab",
                      "#e3e7bb",
                    ][i % 6],
                  } as React.CSSProperties
                }
              >
                <Icon />
                {label}
              </span>
            ))}
          </div>
          <div className="hint">
            Drag to rotate &nbsp; · &nbsp; Scroll to explore
          </div>
        </div>
      </div>
      <div className="wrap techlist">
        <div>
          <h3 data-in>My tech stack</h3>
        </div>
        <div>
          {skills.map(([name, Icon, list]) => (
            <div className="skill" data-in key={name}>
              <b>
                <Icon /> {name}
              </b>
              <div>{list}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
function Work() {
  const [idx, set] = useState(0),
    box = useRef<HTMLDialogElement>(null);
  const current = media[idx];
  const [name, cat] = projects[idx];
  function dismiss(discuss = false) {
    const d = box.current;
    if (!d || d.classList.contains("wa-closing")) return;
    d.classList.add("wa-closing");
    window.setTimeout(
      () => {
        d.close();
        d.classList.remove("wa-closing");
        if (!discuss) return;
        const f = document.querySelector<HTMLFormElement>("#contact form")!;
        const subject = f.elements.namedItem("subject") as HTMLInputElement;
        const message = f.elements.namedItem("message") as HTMLTextAreaElement;
        if (!subject.value || subject.value === subject.dataset.auto)
          subject.value = subject.dataset.auto = "Question about " + name;
        const intro = "Hi Wafa, I’d like to discuss " + name + ". ";
        if (!message.value || message.value === message.dataset.auto)
          message.value = message.dataset.auto = intro;
        else if (
          !message.value.includes(name) &&
          message.value.length + intro.length <= 1200
        )
          message.value = intro + message.value;
        f.scrollIntoView({
          block: "center",
          behavior: document.documentElement.classList.contains("still")
            ? "instant"
            : "smooth",
        });
        f.querySelector("input")?.focus({ preventScroll: true });
      },
      document.documentElement.classList.contains("still") ? 0 : 200,
    );
  }
  return (
    <section id="projects">
      <div className="arch">
        <div className="cover">
          <svg aria-hidden viewBox="-300 -300 600 600" className="sculpt">
            {Array.from({ length: 84 }, (_, i) => (
              <ellipse
                key={i}
                rx={185 + 30 * Math.sin(i / 12)}
                ry={76 + 45 * Math.cos(i / 15)}
                cx={45 * Math.sin(i / 13)}
                cy={32 * Math.cos(i / 9)}
                transform={"rotate(" + i * 2.9 + ")"}
              />
            ))}
          </svg>
          <div>
            <small>03 / Portfolio</small>
            <h2>
              Selected
              <br />
              projects.
            </h2>
            <a href="#work0">Explore all ten ↓</a>
          </div>
        </div>
      </div>
      <div className="surge" aria-hidden>
        <svg viewBox="0 0 1000 220" preserveAspectRatio="none">
          {[-2, -1, 0, 1, 2].map((i) => (
            <path
              key={i}
              transform={"translate(0 " + i * 6 + ")"}
              d="M0 135 L91 130 125 118 155 120 216 93 262 116 288 98 331 127 380 95 425 109 464 78 495 109 520 97 547 124 614 82 665 129 690 111 770 117 815 89 844 125 905 95 946 108 1000 88"
            />
          ))}
        </svg>
      </div>
      <div className="showcase">
        {projects.map(([title, type, Mark, summary], i) => (
          <div id={"work" + i} className="slide" key={title}>
            <button
              className={"work tone" + i}
              onClick={() => {
                set(i);
                box.current?.showModal();
                if (box.current) box.current.scrollTop = 0;
              }}
            >
              {["left", "right"].map((side, j) => (
                <span key={side} className={"slice " + side}>
                  <picture>
                    <source
                      media="(max-width:900px), (pointer:coarse) and (max-width:1100px)"
                      srcSet={"/mobile" + (j ? media[i].right : media[i].left)}
                    />
                    <img
                      loading="lazy"
                      width="410"
                      height="615"
                      decoding="async"
                      alt={j ? "" : title + " interface concept"}
                      src={j ? media[i].right : media[i].left}
                    />
                  </picture>
                </span>
              ))}
              <span className="number" aria-hidden>
                {i + 1}
              </span>
              <span className="caption">
                <small>
                  <Mark /> &nbsp; {type} &nbsp; / &nbsp;{" "}
                  {String(i + 1).padStart(2, "0")} of {projects.length}
                </small>
                <strong>{title}</strong>

                <span>{summary}</span>
                <span className="read">
                  View project <FiArrowRight />
                </span>
                <span className="tools">
                  {projects[i][4]
                    .split(" · ")
                    .slice(0, 7)
                    .map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                </span>
              </span>
            </button>
          </div>
        ))}
      </div>
      <div className="indexlist">
        <small>Project index</small>
        {projects.map(([title], i) => (
          <button
            key={title}
            onClick={() => {
              set(i);
              box.current?.showModal();
              if (box.current) box.current.scrollTop = 0;
            }}
          >
            {title} ↗
          </button>
        ))}
      </div>
      <dialog
        ref={box}
        className={"wa-case tone" + idx}
        aria-labelledby="projectTitle"
        onCancel={(e) => {
          e.preventDefault();
          dismiss();
        }}
        onClick={(e) => {
          if (e.target === box.current) dismiss();
        }}
      >
        <article>
          <button aria-label="Close project" onClick={() => dismiss()}>
            <FiX />
          </button>
          <div className="wa-study">
            <div className="wa-preview">
              <img
                src={current.left}
                alt={name + " desktop concept"}
                loading="lazy"
              />
              <img
                src={current.right}
                alt={name + " mobile concept"}
                loading="lazy"
              />
            </div>
            <small>
              Project {String(idx + 1).padStart(2, "0")} / {cat}
            </small>
            <h2 id="projectTitle">{name}</h2>
            <p>{current.summary}</p>
            <div className="wa-grid">
              {[
                ["Problem", current.problem],
                ["Solution", current.solution],
                ["Tools & features", current.tags],
                ["Architecture", current.architecture],
              ].map(([label, value]) => (
                <div key={label}>
                  <h4>{label}</h4>
                  <p>{value}</p>
                </div>
              ))}
            </div>
            <div className="wa-actions">
              <a href={current.demo} target="_blank" rel="noopener noreferrer">
                View Live Website ↗
              </a>
              <button onClick={() => dismiss(true)}>
                Discuss This Project
              </button>
            </div>
            <p className="wa-note">
              Illustrative mockups. Open the live site to explore the current
              interface.
            </p>
          </div>
        </article>
      </dialog>
    </section>
  );
}
function Footer() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () =>
      setTime(
        new Intl.DateTimeFormat("en-PK", {
          timeZone: "Asia/Karachi",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }).format(new Date()),
      );
    update();
    const timer = window.setInterval(update, 30000);
    return () => window.clearInterval(timer);
  }, []);
  return (
    <footer className="closing">
      <div className="outro" data-in>
        <small className="footer-status">
          <i />
          Open to opportunities
        </small>
        <h2>
          Have a role or a project?
          <br />
          <span>Let’s build it together.</span>
        </h2>
        <p>
          I’m open to remote roles, internships and freelance projects in
          software engineering, full-stack development and AI. Tell me what
          you’re working on and where I can help.
        </p>
        <div className="outro-links">
          <a href="#contact">
            Get in touch <FiArrowRight />
          </a>
          <a href="#projects">Explore my work</a>
        </div>
      </div>
      <div className="footer-grid">
        <div className="footer-identity">
          <a href="#home" className="footer-brand">
            WA<span>Wafa Abbas</span>
          </a>
          <p>Software engineering · Applied AI</p>
        </div>
        <div>
          <h3>Explore</h3>
          <div className="footer-links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#approach">My approach</a>
            <a href="#education">Education</a>
          </div>
        </div>
        <div>
          <h3>Connect</h3>
          <div className="footer-links">
            <a href={links[2][1]}>GitHub ↗</a>
            <a href={links[3][1]}>LinkedIn ↗</a>
            <a href={cv} download>
              Download CV <FiDownload />
            </a>
            <a href="#contact">Contact</a>
          </div>
        </div>
        <div>
          <h3>Status</h3>
          <p className="footer-status">
            <i /> Open to remote work
          </p>
          <p>Islamabad, Pakistan · PKT</p>
          <p>Local time {time || "—"}</p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} Wafa Abbas. Designed &amp; Built by Wafa
          Abbas.
        </span>
        <a href={"mailto:" + email}>{email}</a>
        <a href="#home">
          Back to top <FiArrowUp />
        </a>
      </div>
    </footer>
  );
}
export function App() {
  const [lite, change] = useState(initialLite),
    [panel, show] = useState(""),
    [active, select] = useState("home"),
    [light, theme] = useState(false);
  useEffect(() => motion(lite, select, theme), [lite]);
  useEffect(() => {
    const close = (e: Event) => {
      if (
        !e
          .composedPath()
          .some((n) => n instanceof Element && n.matches("header,nav")) ||
        (e.target as Element).closest("a")
      )
        show("");
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") show("");
    };
    document.addEventListener("click", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", esc);
    };
  }, []);
  const toggle = () => {
    // Keep the current section in view when sticky scenes expand or collapse.
    const which = Array.from(
      document.querySelectorAll<HTMLElement>(".slide, section, footer"),
    )
      .filter(
        (el) =>
          el.getBoundingClientRect().top <= innerHeight * 0.45 &&
          el.getBoundingClientRect().bottom > innerHeight * 0.45,
      )
      .at(-1);
    const position = which?.getBoundingClientRect();
    change(!lite);
    show("");
    if (which && position)
      requestAnimationFrame(() => {
        const relative = Math.min(
          Math.max(0, -position.top),
          Math.max(0, which.offsetHeight - innerHeight),
        );
        window.scrollBy({
          top: which.getBoundingClientRect().top + relative,
          behavior: "instant",
        });
      });
    try {
      localStorage.setItem("wa-lite", lite ? "0" : "1");
    } catch {
      /* optional */
    }
  };
  const mode = (
    <button className="mode" aria-pressed={!lite} onClick={toggle}>
      Motion {lite ? "off" : "on"}
    </button>
  );
  return (
    <div className={lite ? "lite" : "live"}>
      <header
        className={
          (light ? "ink" : "") +
          (active === "contact" && light ? " last-page" : "")
        }
      >
        <button
          className="brand"
          aria-expanded={panel === "links"}
          onClick={() => show(panel === "links" ? "" : "links")}
        >
          <em>WA</em>Wafa Abbas
        </button>
        <span className="available">Open to remote work</span>
        <Social />
        <a className="talk" href="#contact">
          Let’s talk
        </a>
        <button
          className="hamb"
          aria-label="Navigation"
          aria-expanded={panel === "nav"}
          onClick={() => show(panel === "nav" ? "" : "nav")}
        >
          {panel === "nav" ? <FiX /> : <FiMenu />}
        </button>
        {panel === "links" && <Social full />}
      </header>
      <nav className={panel === "nav" ? "open" : ""} aria-label="Portfolio">
        {pages.map((p) => (
          <a
            aria-current={active === p.toLowerCase() ? "location" : undefined}
            key={p}
            href={"#" + p.toLowerCase()}
          >
            {p}
          </a>
        ))}
        {mode}
      </nav>
      <div id="wa-progress" aria-hidden />
      <main>
        <section id="home">
          <div className="pin">
            <div className="scene">
              <div className="wash" />
              <div className="backlight" aria-hidden />
              <svg
                className="ray"
                viewBox="0 0 1000 560"
                preserveAspectRatio="none"
                aria-hidden
              >
                <path d="M60 532 Q210 323 450 310 T1000 177" />
                <path d="M356 535 Q465 290 743 251 Q883 230 1000 18" />
              </svg>
              <svg
                className="v12-trails"
                viewBox="0 0 1000 560"
                preserveAspectRatio="none"
                aria-hidden
              >
                {[
                  "M-35 555 Q160 385 365 346 T1030 85",
                  "M285 580 Q450 360 737 293 Q905 235 1030 -18",
                ].map((d, i) =>
                  ["base", "trace", "point"].map((k) => (
                    <path
                      key={k + i}
                      d={d}
                      pathLength="100"
                      className={k + (i ? " sage" : "")}
                    />
                  )),
                )}
              </svg>
              <svg
                width="0"
                height="0"
                style={{ position: "absolute" }}
                aria-hidden
              >
                <defs>
                  <filter id="cutout" colorInterpolationFilters="sRGB">
                    <feGaussianBlur in="SourceAlpha" stdDeviation="1.35" />
                    <feComponentTransfer>
                      <feFuncA type="linear" slope="1.7" intercept="-.48" />
                    </feComponentTransfer>
                    <feComposite in="SourceGraphic" operator="in" />
                  </filter>
                </defs>
              </svg>
              <div className="photo">
                <img
                  src="/portrait.webp"
                  width="1298"
                  height="1212"
                  alt="Wafa Abbas"
                />
              </div>
              <div className="pitch">
                <small>Software Engineering × AI</small>
                <h2>
                  Engineering
                  <br />
                  intelligent
                  <br />
                  experiences.
                </h2>
              </div>
              <div className="intro">
                <span className="available">Open to remote work</span>
                <h1>Wafa Abbas</h1>
                <b>Software Engineer &amp; AI Developer</b>
                <p>
                  I build full-stack web apps and AI tools for everyday tasks.
                </p>
                <Controls />
              </div>
              <a className="down" aria-label="About Wafa" href="#about">
                <FiChevronDown />
              </a>
            </div>
            <div className="deck" aria-hidden>
              {roles.map(([title, text, I], i) => (
                <div className="card" key={title}>
                  <small>WA &nbsp; / &nbsp; 0{i + 1}</small>
                  <I />
                  <h3>
                    {title.split(" ").slice(0, -1).join(" ")}
                    <br />
                    <em>{title.split(" ").at(-1)}</em>
                  </h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="about">
          <div aria-hidden className="contour">
            <i />
            <i />
            <i />
          </div>
          <div className="wrap split">
            <div
              className="desk"
              role="img"
              aria-label="Illustration of Wafa working at a laptop"
            />
            <div className="bio">
              <small>01 / About me</small>
              <h2>
                <span>
                  Hi, I’m <i>Wafa.</i>
                </span>
              </h2>
              <BioText text="I’m a Software Engineering undergraduate at CUST, Islamabad, with a passion for Full-Stack Development, Artificial Intelligence, and Machine Learning." />
              <BioText text="I build intelligent, scalable, and user-centric digital solutions, ranging from modern web applications to AI-powered systems. My work combines clean architecture, thoughtful design, and practical problem-solving to transform ideas into meaningful digital experiences." />
              <BioText text="Driven by curiosity and continuous learning, I’m always exploring emerging technologies and open to remote opportunities, innovative projects, and professional collaborations." />
              <Controls />
            </div>
          </div>
        </section>
        <div className="sweep" aria-hidden>
          <i />
        </div>
        <Stack lite={lite} />
        <Work />
        <Approach lite={lite} />
        <section id="education">
          <div className="academic">
            <div className="cap" aria-hidden />
            <div className="edintro">
              <small>05 / Learning</small>
              <h2>
                <span>My Education</span>
              </h2>
              <p>My academic journey in technology and software engineering.</p>
            </div>
            <div className="track">
              {education.map(([date, title, uni, location], i) => {
                const Icon = [FaGraduationCap, FiBookOpen, FiAward][i];
                return (
                  <article key={date} className={"school school" + i}>
                    <div className="art" />
                    <i>
                      <Icon />
                    </i>
                    <small>
                      <FiCalendar /> {date}
                    </small>
                    <h3>{title}</h3>
                    <p>
                      <FaUniversity /> <span>{uni}</span>
                    </p>
                    <p>
                      <FiMapPin /> {location}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
        <section id="contact">
          <div className="blinds" aria-hidden>
            {Array.from({ length: 8 }, (_, i) => (
              <i key={i} />
            ))}
          </div>
          <div className="contact-grid">
            <div className="contact-info" data-in>
              <small>06 / Contact</small>
              <h2>
                Let’s <span>talk.</span>
              </h2>
              <p>
                Open to remote work in software engineering, full-stack
                development and applied AI.
              </p>
              <div className="contact-details">
                <div>
                  <a href={"mailto:" + email}>
                    <span>
                      <FiMail />
                    </span>
                    {email}
                  </a>
                  <Copy value={email} />
                </div>
                <div>
                  <a href="tel:+923135364959">
                    <span>
                      <FiPhone />
                    </span>
                    +92 313 5364959
                  </a>
                </div>
              </div>
              <div className="connection">
                <b>Connect with me</b>
                <Social />
              </div>
              <img
                className="studio"
                src="/contact-studio.webp"
                alt=""
                loading="eager"
                decoding="async"
                width="1008"
                height="672"
              />
            </div>
            <div className="message" data-in>
              <Contact />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
if (typeof document !== "undefined")
  createRoot(document.getElementById("root")!).render(
    <>
      <App />
      <Analytics />
      <SpeedInsights />
    </>,
  );
