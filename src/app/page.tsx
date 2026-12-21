import type { Metadata } from "next";
import Link from "next/link";
import ProjectList from "./project-list";
import "./portfolio-home.css";

const title = "Caroline McLallen | Systems Analyst, Networking & Infrastructure";
const description =
  "Austin-based systems analyst with over six years of enterprise IT experience in network operations, identity and systems administration, automation, and independent Linux infrastructure research.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", type: "website" },
  twitter: { card: "summary", title, description },
};

export default function Home() {
  return (
    <div className="portfolio-home">
<a className="skip" href="#main">Skip to content</a><div className="wrap">
<header className="mast"><nav aria-label="Main"><a href="#infrastructure">Infrastructure</a><a href="#experience">Experience</a><a href="#work">Projects</a><a href="#skills">Skills</a><a href="#contact">Contact</a></nav></header>
<main id="main" tabIndex={-1}><span id="content" /><div className="intro"><div><h1 id="top">Caroline McLallen</h1><p><strong>Systems Analyst | Networking, Infrastructure &amp; Automation</strong></p><p>I work in enterprise IT, with over six years of experience supporting systems, networks and the people who depend on them. My current role focuses on systems automation in the public sector.</p><p>Outside of work, I build and operate Linux-based AI services and study networking. I am interested in how systems behave under failure, resource constraints and changing operating conditions.</p><p className="hero-contacts"><a href="mailto:caroline360@gmail.com">Email</a><a href="https://www.linkedin.com/in/caroline-mclallen/">LinkedIn</a><a href="https://github.com/figgy-ops">GitHub</a></p></div><div className="index-mark" aria-hidden="true"><span>C / M</span></div></div>
<section id="infrastructure" className="section" aria-labelledby="infrastructure-heading">
<h2 id="infrastructure-heading">Infrastructure</h2>
<div className="infra-grid">
<article><h3>Network operations</h3><p>Hands-on switch installation, rack and stack, VLAN and switch port assignments, and connectivity troubleshooting. Experience with Cisco Catalyst switching and Fortinet networking equipment, alongside Cisco Meraki wireless infrastructure.</p></article>
<article><h3>Enterprise systems</h3><p>Windows endpoints and accounts, Active Directory, Entra ID, Microsoft 365 access and external sharing, device deployment and troubleshooting. Familiar with FortiClient EMS, SolarWinds Orion and Datto RMM in enterprise environments.</p></article>
<article><h3>Automation</h3><p>Build PowerShell and Bash scripts and workflow automations to reduce repetitive administration, validate records and surface failures. Test repeat runs, recovery paths and permission boundaries.</p></article>
<article><h3>Independent infrastructure work</h3><p>Operate Linux and Docker Compose services, local model inference, persistent state and backups on commodity hardware. Currently studying for the Cisco CCNA.</p></article>
</div>
</section>
<section id="experience" className="section" aria-labelledby="experience-heading">
<h2 id="experience-heading">Experience</h2>
<div className="jobs">
<article className="job"><h3>Systems Analyst III / Automation Specialist</h3><p className="job-meta">Public sector · August 2026 to present</p>
<p>Build and maintain internal systems for staff training, intake and compliance. Developed <Link href="/training.html">training assignment workflows</Link> with duplicate checks, per-record failure logging and separate certificate generation after verified completion.</p>
<p>Automate identity and application administration with PowerShell and Power Automate. Built an <Link href="/inventory.html">application inventory</Link> for compliance reviews and document accessibility issues and remediation for public websites.</p>
</article>
<article className="job"><h3>IT Support Specialist III</h3><p className="job-meta">Public sector · February 2024 to July 2026</p>
<p>Supported users and enterprise systems across multiple locations, including account and access troubleshooting, Microsoft 365 administration, endpoint support and network connectivity. Worked with network and endpoint support tools as part of the broader IT environment.</p>
<p>Rebuilt the <Link href="/contracts.html">staff intranet and contract library</Link>, organized records using metadata, and documented site ownership, permissions and external sharing. Troubleshot guest access and helped users navigate collaboration systems.</p>
</article>
<article className="job"><h3>Microsoft 365 / SharePoint Consultant</h3><p className="job-meta">Independent consulting · June 2025 to present</p><p>Advise on access, document organization and collaboration system design. Translate operational requirements into manageable permissions, processes and site structures.</p></article>
<article className="job"><h3>IT / Operations Support Specialist</h3><p className="job-meta">Private law firm · May 2020 to February 2024</p><p>Supported employee accounts, devices and business applications, and maintained the firm&apos;s internal and public web systems. Developed practical experience troubleshooting the systems a small organization relies on day to day.</p></article>
</div></section>
<section id="engineering-projects" className="section" aria-labelledby="engineering-projects-heading">
<h2 id="engineering-projects-heading">Chronadia</h2>
<p className="job-meta">Independent research and infrastructure project</p>
<div className="continuum-grid"><div>
<p>Chronadia (formerly Continuum) is my independent artificial life and cybernetics research project. I am investigating whether persistent AI agents can develop distinct behavioral histories, adapt to feedback and retain continuity when their underlying models change or their state is forked.</p>
<p>The prototype runs on a CPU-only Linux host with Docker Compose, Ollama and SQLite. It separates agent state from inference and supports sandboxed execution, checkpoints, communication records and reproducible experiments. In the latest two-agent experiment, all 16 executive decisions passed validation; sustained independent follow-through and memory-driven decisions remain open research problems.</p>
<p><Link href="/chronadia.html">Read the technical case study</Link></p>
</div><figure style={{margin:0,maxWidth:"36rem"}}><svg role="img" aria-labelledby="chronadia-architecture-title chronadia-architecture-desc" viewBox="0 0 360 270" style={{display:"block",width:"100%",height:"auto",maxWidth:"36rem",background:"#1c1723",border:"1px solid #675477",borderRadius:"4px"}} xmlns="http://www.w3.org/2000/svg"><title id="chronadia-architecture-title">Chronadia local AI architecture</title><desc id="chronadia-architecture-desc">A Linux host runs Docker Compose services. The application communicates with the Ollama inference service and reads and writes persistent state. State can be backed up and exported.</desc><g fill="none" stroke="#bfa9d5" strokeWidth="1.7" strokeLinejoin="round"><path d="M180 50 V68"/><path d="M180 106 V116 H87 V126"/><path d="M180 116 H273 V126"/><path d="M162 148 H198"/><path d="M87 170 V202"/><path d="M162 224 H198"/></g><g><rect x="100" y="12" width="160" height="38" rx="4" fill="#30243e" stroke="#aa94c0"/><text x="180" y="35" textAnchor="middle" fill="#f0e8f6" fontSize="12" fontFamily="system-ui,sans-serif"><tspan x="180" dy="0">Linux host</tspan></text></g><g><rect x="100" y="68" width="160" height="38" rx="4" fill="#30243e" stroke="#aa94c0"/><text x="180" y="91" textAnchor="middle" fill="#f0e8f6" fontSize="12" fontFamily="system-ui,sans-serif"><tspan x="180" dy="0">Docker Compose</tspan></text></g><g><rect x="12" y="126" width="150" height="44" rx="4" fill="#30243e" stroke="#aa94c0"/><text x="87" y="145" textAnchor="middle" fill="#f0e8f6" fontSize="12" fontFamily="system-ui,sans-serif"><tspan x="87" dy="0">Chronadia</tspan><tspan x="87" dy="14">Agent service</tspan></text></g><g><rect x="198" y="126" width="150" height="44" rx="4" fill="#30243e" stroke="#aa94c0"/><text x="273" y="145" textAnchor="middle" fill="#f0e8f6" fontSize="12" fontFamily="system-ui,sans-serif"><tspan x="273" dy="0">Ollama</tspan><tspan x="273" dy="14">Local inference</tspan></text></g><g><rect x="12" y="202" width="150" height="44" rx="4" fill="#30243e" stroke="#aa94c0"/><text x="87" y="221" textAnchor="middle" fill="#f0e8f6" fontSize="12" fontFamily="system-ui,sans-serif"><tspan x="87" dy="0">Persistent state</tspan><tspan x="87" dy="14">SQLite</tspan></text></g><g><rect x="198" y="202" width="150" height="44" rx="4" fill="#30243e" stroke="#aa94c0"/><text x="273" y="221" textAnchor="middle" fill="#f0e8f6" fontSize="12" fontFamily="system-ui,sans-serif"><tspan x="273" dy="0">Backups</tspan><tspan x="273" dy="14">and exports</tspan></text></g></svg><figcaption className="muted" style={{marginTop:".45rem"}}>Local inference and application services run on Linux, with persistent state and backup/export capabilities.</figcaption></figure></div>
</section>
<section id="skills" className="section" aria-labelledby="skills-heading">
<h2 id="skills-heading">Tools &amp; credentials</h2>
<div className="infra-grid">
<div><h3>Networking &amp; operations</h3><p>Cisco Catalyst, Cisco Meraki, Fortinet, Windows, Active Directory, Microsoft Entra ID, SolarWinds Orion, Datto RMM.</p></div>
<div><h3>Automation &amp; systems</h3><p>PowerShell, Bash, Power Automate, PnP PowerShell, SharePoint Online, SPFx, Python, TypeScript, React and pytest.</p></div>
<div><h3>Independent research</h3><p>Ubuntu Linux, Docker Compose, Ollama, SQLite, local inference, persistent agent services.</p></div>
<div><h3>Credentials &amp; study</h3><p>Fortinet NSE Level 3: Certified Associate; Career Essentials in System Administration. CCNA study in progress.</p><p id="accessibility">WCAG 2.1 and 2.2, keyboard testing, WAVE and accessible component design.</p></div>
</div></section>
<section id="work" className="section"><h2>Projects</h2><p className="muted">Independent research, enterprise automation and simplified demonstrations. Work-related simulations use fictional records and do not connect to internal systems.</p>
<ProjectList /></section>
<section id="demos" className="section" aria-labelledby="demos-heading">
<h2 id="demos-heading">Demos</h2><p className="muted">Interactive demos with fictional content.</p>
<div className="demo-group">
<h3>Power Automate</h3>
<ul className="list project-list">
<li><Link href="/training.html"><div><strong>Training Assignment Flow</strong><p>Run a batch and inspect what happened at each step.</p></div></Link></li>
</ul>
</div>
<div className="demo-group">
<h3>SharePoint Framework</h3>
<ul className="list project-list">
<li><Link href="/demos/program-workspace"><div><strong>Program Workspace</strong><p>Browse program resources, filter teams, and open a participant profile.</p></div></Link></li>
</ul>
</div>
<details className="other-demos">
<summary>More demos</summary>
<div className="demo-group">
<h3>Web interfaces</h3>
<ul className="list project-list">
<li><Link href="/demos/legal-services"><div><strong>Legal Services</strong><p>Browse practice areas and open the sample attorney profile.</p></div></Link></li>
<li><Link href="/demos/product-catalog"><div><strong>Product Catalog</strong><p>Filter products and inspect sample feed information.</p></div></Link></li>
</ul>
</div></details>
</section>


</main><footer id="contact"><a href="mailto:caroline360@gmail.com">Email</a> · <a href="https://github.com/figgy-ops">GitHub</a> · <a href="https://www.linkedin.com/in/caroline-mclallen/">LinkedIn</a></footer></div>
    </div>
  );
}
