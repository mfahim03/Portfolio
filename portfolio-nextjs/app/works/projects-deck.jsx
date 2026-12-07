"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import TechIcon from "../tech-icon";

const filters = [
{ id: "all", label: "All work" },
{ id: "mobile", label: "Mobile apps" },
{ id: "web", label: "Web systems" },
{ id: "others", label: "Others" },
];

function categoryOf(project) {
if (project.project_type === "mobile") return "mobile";
if (project.project_type === "web" && !/pipeline|katalon|automation/i.test(project.title)) return "web";
return "others";
}

function mediaLabel(project) {
if (project.project_type === "mobile") return "MOBILE APPLICATION";
if (project.project_type === "web") return "WEB SYSTEM";
return "OTHERS";
}

function DemoIcon({ url }) {
if (/youtu\.be|youtube\.com/i.test(url)) return <TechIcon name="YouTube" />;
return <span className="demo-link-icon" aria-hidden="true">▶</span>;
}

export default function ProjectsDeck({ projects }) {
const [filter, setFilter] = useState("all");
const [selectedId, setSelectedId] = useState(projects[0]?.id || "");
const filtered = useMemo(() => filter === "all" ? projects : projects.filter((project) => categoryOf(project) === filter), [filter, projects]);
const selected = filtered.find((project) => project.id === selectedId) || filtered[0];
const selectedIndex = Math.max(0, filtered.findIndex((project) => project.id === selected?.id));
const images = selected?.image_urls || [];

function chooseFilter(id) {
    const next = id === "all" ? projects : projects.filter((project) => categoryOf(project) === id);
    setFilter(id);
    setSelectedId(next[0]?.id || "");
}

function stepProject(direction) {
    if (!filtered.length) return;
    const nextIndex = (selectedIndex + direction + filtered.length) % filtered.length;
    setSelectedId(filtered[nextIndex].id);
}

if (!selected) return <p className="deck-empty">No projects yet. Add one in the admin panel.</p>;

return <section className="projects-deck" aria-label="Project folder">
    <div className="deck-toolbar">
    <div className="works-filters" role="group" aria-label="Filter projects">
        {filters.map((item) => <button type="button" key={item.id} className={filter === item.id ? "active" : ""} aria-pressed={filter === item.id} onClick={() => chooseFilter(item.id)}>
        {item.label}<span>{String(item.id === "all" ? projects.length : projects.filter((project) => categoryOf(project) === item.id).length).padStart(2, "0")}</span>
        </button>)}
    </div>
    <span className="deck-count">{String(selectedIndex + 1).padStart(2, "0")} <i>/</i> {String(filtered.length).padStart(2, "0")}</span>
    </div>

    <div className="project-folder-stack" key={selected.id}>
    <article className="fan-project-details project-folder-card" aria-live="polite">
        <div className={`fan-project-preview ${selected.project_type === "mobile" ? "is-mobile-project" : ""}`}>
        <span className="fan-preview-label">{mediaLabel(selected)}</span>
        {images.length ? <div className={`fan-project-media-grid ${selected.project_type === "mobile" ? "is-mobile" : "is-web"}${images.length === 1 ? " is-single" : " is-multiple"}`} style={{ "--mobile-columns": Math.min(images.length, 3) }}>
            {images.map((image, index) => selected.project_type === "mobile"
            ? <div className="fan-phone-frame" key={`${image}-${index}`}><span className="fan-phone-sensor" /><Image src={image} alt={`${selected.title} screenshot ${index + 1}`} fill sizes="(max-width: 640px) 30vw, 18vw" unoptimized /></div>
            : <div className="fan-browser-frame" key={`${image}-${index}`}><div className="fan-browser-bar"><i /><i /><i /><span>{mediaLabel(selected)}</span></div><Image src={image} alt={`${selected.title} screenshot ${index + 1}`} fill sizes="(max-width: 640px) 40vw, 24vw" unoptimized /></div>)}
        </div>
            : <div className="fan-project-art"><span>{String(selectedIndex + 1).padStart(2, "0")}</span><i /><strong>{selected.title.split(" · ")[0]}</strong><small>{(selected.technologies || []).slice(0, 3).join(" · ")}</small></div>}
        </div>
        <div className="fan-project-copy">
        <div className="fan-project-meta"><span>PROJECT {String(selected.sort_order || selectedIndex + 1).padStart(2, "0")}</span><span>{categoryOf(selected).toUpperCase()}</span></div>
        <h3>{selected.title.split(" · ")[0]}</h3>
        <p className="fan-project-summary">{selected.summary}</p>
        <dl className="fan-project-stack"><div><dt>FRONTEND</dt><dd>{selected.frontend || "—"}</dd></div><div><dt>BACKEND</dt><dd>{selected.backend || "—"}</dd></div></dl>
        {!!selected.technologies?.length && <div className="fan-project-tools"><span>TOOLS & METHODS</span><ul>{selected.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul></div>}
        <div className="fan-project-footer">
            <div className="fan-project-links">
                {selected.website_url && <a href={selected.website_url} target="_blank" rel="noreferrer">
                    <span className="fan-site-icon" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none">
                        <circle cx="8" cy="8" r="6.25" /><ellipse cx="8" cy="8" rx="2.75" ry="6.25" />
                        <path d="M2 6h12M2 10h12" /></svg></span> Live URL</a>}
                        {selected.repo_url && <a href={selected.repo_url} target="_blank" rel="noreferrer"><TechIcon name="GitHub" /> GitHub <span aria-hidden="true"></span></a>}{selected.demo_url && <a href={selected.demo_url} target="_blank" rel="noreferrer"><DemoIcon url={selected.demo_url} /> Demo <span aria-hidden="true"></span></a>}{selected.figma_url && <a href={selected.figma_url} target="_blank" rel="noreferrer"><TechIcon name="Figma" /> Figma <span aria-hidden="true"></span></a>}</div>
            {filtered.length > 1 && <div className="fan-project-navigation"><button type="button" onClick={() => stepProject(-1)} aria-label="Previous project">←</button><button type="button" onClick={() => stepProject(1)} aria-label="Next project">→</button></div>}
        </div>
        </div>
    </article>
    </div>
</section>;
}
