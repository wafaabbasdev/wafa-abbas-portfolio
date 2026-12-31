import {useEffect, useRef, useState} from "react";
import {
  FiArrowDown, FiArrowLeft, FiArrowRight, FiCalendar, FiClipboard,
  FiLayers, FiCode, FiCheckCircle, FiUploadCloud, FiRefreshCw,
} from "react-icons/fi";

const steps = [
  { title: "Planning", Icon: FiCalendar, headline: "Start with the right problem.", text: "Define the purpose, users, constraints and scope before writing code.", tasks: ["Identify user needs and the problem to solve", "Set goals, scope and a realistic timeline", "Assess technical feasibility and risks"], output: "Project brief & roadmap" },
  { title: "Analysis", Icon: FiClipboard, headline: "Turn needs into requirements.", text: "Understand how the product should work, what it must protect, and how success can be measured.", tasks: ["Map user journeys and functional requirements", "Identify non-functional and data requirements", "Define acceptance criteria and priorities"], output: "Requirements specification" },
  { title: "Design", Icon: FiLayers, headline: "Make the solution understandable.", text: "Plan the architecture, interfaces and data flow before committing to the implementation.", tasks: ["Sketch accessible, responsive interfaces", "Design components, APIs and database schema", "Prototype and review key interactions"], output: "Architecture & interactive prototype" },
  { title: "Development", Icon: FiCode, headline: "Build one reliable piece at a time.", text: "Translate the design into maintainable software with a clear separation between application layers.", tasks: ["Implement frontend, backend and data integrations", "Train or integrate models where relevant", "Use Git, code reviews and modular implementation"], output: "Working application & source code" },
  { title: "Testing", Icon: FiCheckCircle, headline: "Prove that it works.", text: "Check the experience against requirements and investigate failures rather than hiding them.", tasks: ["Run unit, integration and end-to-end tests", "Check accessibility, mobile layout and edge cases", "Evaluate model behavior where applicable"], output: "Test results & resolved defects" },
  { title: "Deployment", Icon: FiUploadCloud, headline: "Prepare the release.", text: "Package the application, configure its environment and make the release repeatable.", tasks: ["Configure builds and environment variables", "Check security, performance and production settings", "Document release and rollback steps"], output: "Release plan & deployed build" },
  { title: "Maintenance", Icon: FiRefreshCw, headline: "Keep improving after release.", text: "Use feedback, monitoring and practical fixes to keep the product useful over time.", tasks: ["Monitor issues and collect feedback", "Patch dependencies and address regressions", "Prioritize improvements for the next iteration"], output: "Maintenance backlog & improvement cycle" },
];

export function Approach({lite}: {lite: boolean}) {
  const [selected, choose] = useState<number | null>(null);
  const [inside, enter] = useState(false);
  const gallery = useRef<HTMLDivElement>(null);
  const wall = useRef<HTMLDivElement>(null);
  const detail = useRef<HTMLDivElement>(null);
  const back = useRef<HTMLButtonElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const startDoor = useRef<HTMLButtonElement | null>(null);
  const busy = useRef(false);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => {
    if (inside) back.current?.focus({preventScroll:true});
    if (gallery.current) gallery.current.inert = inside;
    if (detail.current) detail.current.inert = !inside;
  }, [inside, selected]);
  const phone=()=>matchMedia("(max-width:900px), (pointer:coarse) and (max-width:1100px)").matches;
  function open(i:number, el:HTMLButtonElement) {
    if (busy.current || selected !== null) return;
    busy.current = true;
    startDoor.current = el;
    const compact=phone();
    const g = gallery.current!.getBoundingClientRect(), r = el.getBoundingClientRect();
    if(!compact || Math.abs(g.top)>24) gallery.current!.closest("section")!.scrollIntoView({behavior:"instant",block:"start"});
    const zoom = Math.min(compact ? 2.65 : 5.5, Math.max(2.1, g.height / r.height * 1.9));
    wall.current!.style.setProperty("--zoom", String(zoom));
    wall.current!.style.setProperty("--cam-x", (g.width / 2 - (r.left - g.left + r.width / 2)) + "px");
    wall.current!.style.setProperty("--cam-y", (g.height / 2 - (r.top - g.top + r.height * .48)) + "px");
    choose(i);
    timer.current = window.setTimeout(() => {enter(true); busy.current = false;}, lite ? 0 : compact ? 185 : 420);
  }
  function close() {
    if (busy.current) return;
    busy.current = true;
    enter(false);
    gallery.current?.closest("section")?.scrollIntoView({behavior:"instant",block:"start"});
    timer.current = window.setTimeout(() => {
      choose(null);
      busy.current = false;
      requestAnimationFrame(() => startDoor.current?.focus({preventScroll:true}));
    }, lite ? 0 : phone() ? 160 : 320);
  }
  const step = selected === null ? null : steps[selected];
  return (
    <section id="approach" aria-labelledby="process-title">
      <div className="process-stage">
        <div className="gallery" ref={gallery} data-open={selected !== null} data-inside={inside}>
          <div className="wall" ref={wall}>
            <div className="gallery-intro">
              <small>04 / My approach</small>
              <h2 id="process-title">How I <em>build.</em></h2>
              <p>Seven stages of the software development lifecycle.</p>
            </div>
            <div className="doors">
              {steps.map(({title, Icon}, i) => (
                <button className="door" key={title} aria-label={`Open stage ${i+1}: ${title}`}
                  aria-expanded={selected===i && inside} data-entering={selected===i ? "" : undefined}
                  onClick={e=>open(i,e.currentTarget)} style={{"--i":i} as React.CSSProperties}>
                  <span className="doorway" aria-hidden="true">
                    <span className="leaf"><Icon/><span className="brass">{title}</span><span className="handle"/></span>
                  </span>
                  <span className="door-label">0{i+1} · {title}</span>
                </button>
              ))}
            </div>
            <div className="floor"><span><FiArrowDown/> Choose a door or keep scrolling</span><a href="#education">Skip to education <FiArrowRight/></a></div>
          </div>
        </div>
        {step && <div ref={detail} className={"door-detail" + (inside ? " entered":"")} onKeyDown={e=>{if(e.key==="Escape") close()}}>
          <div className="detail-inner">
            <button ref={back} className="back-door" onClick={close}><FiArrowLeft/> Back to Doors</button>
            <div className="detail-copy">
              <span className="stage-icon"><step.Icon/></span>
              <small>SDLC · Stage {String(selected!+1).padStart(2,"0")} / 07</small>
              <h3>{step.title}</h3><h4>{step.headline}</h4>
              <p>{step.text}</p>
            </div>
            <div className="stage-card">
              <h4>Key activities</h4>
              <ol>{step.tasks.map((s,i)=><li key={s}><span>0{i+1}</span>{s}</li>)}</ol>
              <div className="stage-output"><small>Expected deliverable</small><b>{step.output}</b></div>
            </div>
            <div className="detail-bottom"><div aria-label={`Stage ${selected!+1} of seven`}>{steps.map((s,i)=><i key={s.title} className={i===selected?"current":""}/>)}</div><a href="#education">Continue to education <FiArrowRight/></a></div>
          </div>
        </div>}
      </div>
    </section>
  );
}
