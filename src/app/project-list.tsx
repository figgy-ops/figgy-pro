"use client";

import Link from "next/link";
import { useState } from "react";

const filters = [
  ["all", "All"],
  ["infrastructure", "Infrastructure"],
  ["automation", "Automation"],
  ["sharepoint", "SharePoint"],
  ["accessibility", "Accessibility"],
] as const;
type Topic = (typeof filters)[number][0];

const projects: { href: string; title: string; detail: string; topics: Topic[]; anchor?: string }[] = [
  { href: "/chronadia.html", title: "Chronadia: persistent AI agent research", detail: "Self-hosted agent infrastructure, durable state, sandboxed execution and controlled experiments in behavioral continuity.", topics: ["infrastructure"] },
  { href: "/training.html", title: "SharePoint training assignments and certificates", detail: "Run a batch and see how the flow checks prior records and logs failures.", topics: ["automation", "sharepoint"], anchor: "ai-automation" },
  { href: "/contracts.html", title: "SharePoint intranet and governance", detail: "Find a contract and check how access changes by role.", topics: ["sharepoint"], anchor: "sharepoint-administration" },
  { href: "/inventory.html", title: "Application inventory and accessibility tracking", detail: "Filter an application inventory, review a record, and update its status.", topics: ["sharepoint", "accessibility"], anchor: "web-accessibility" },
  { href: "/onboarding.html", title: "Intern onboarding workspace", detail: "Choose a division and submit a sample weekly timesheet.", topics: ["automation", "sharepoint"] },
];

export default function ProjectList() {
  const [topic, setTopic] = useState<Topic>("all");
  const matching = (project: (typeof projects)[number]) =>
    topic === "all" || project.topics.includes(topic);
  const count = projects.filter(matching).length;

  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">
        {filters.map(([key, label]) => (
          <button key={key} type="button" aria-pressed={key === topic} onClick={() => setTopic(key)}>
            {label}
          </button>
        ))}
      </div>
      <p className="muted" role="status">{count} {count === 1 ? "project" : "projects"}</p>
      <ul className="list project-list">
        {projects.map((project) => (
          <li id={project.anchor} key={project.href} hidden={!matching(project)}>
            <Link href={project.href}><strong>{project.title}</strong><p>{project.detail}</p></Link>
          </li>
        ))}
      </ul>
    </>
  );
}
