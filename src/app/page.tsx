import type { Metadata } from "next";
import Link from "next/link";
import ProjectList from "./project-list";
import "./portfolio-home.css";

const title = "Caroline McLallen | Systems Analyst, Networking & Infrastructure";
const description =
  "Systems analyst in Austin with experience in enterprise IT, network operations, systems administration and automation. Explore infrastructure interests and technical projects.";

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
<header className="mast"><nav aria-label="Main"><a href="#infrastructure">Infrastructure</a><a href="#engineering-projects">Technical projects</a><a href="#experience">Experience</a><a href="#skills">Skills</a><a href="#work">Projects</a><a href="#demos">Demos</a><a href="#contact">Contact</a></nav></header>
<main id="main" tabIndex={-1}><span id="content" /><div className="intro"><div><h1 id="top">Caroline McLallen</h1><p><strong>Systems Analyst | Networking, Infrastructure &amp; Automation</strong></p><p>I have over six years of experience in enterprise IT, systems administration and automation, including hands-on network operations.</p><p>My technical interests include network infrastructure, Linux systems, self-hosted AI and infrastructure automation. I continue to expand my expertise through independent technical projects and CCNA studies.</p><p className="hero-contacts"><a href="mailto:caroline360@gmail.com">Email</a><a href="https://www.linkedin.com/in/caroline-mclallen/">LinkedIn</a><a href="https://github.com/figgy-ops">GitHub</a></p></div><div className="index-mark" aria-hidden="true"><span>C / M</span></div></div>
<section id="infrastructure" className="section" aria-labelledby="infrastructure-heading">
<h2 id="infrastructure-heading">Networking &amp; infrastructure</h2>
<p>Hands-on experience from enterprise IT support and administration, alongside ongoing independent study.</p>
<div className="jobs">
<article className="job"><h3>Network operations</h3><p>Physical switch installation, racking and stacking, VLAN and switch port assignments, and connectivity troubleshooting. Familiar with Fortinet networking and endpoint management, Cisco Meraki wireless infrastructure and network monitoring.</p><figure style={{margin:"1rem 0",maxWidth:"46rem"}}><svg role="img" aria-labelledby="network-topology-title network-topology-desc" viewBox="0 0 360 270" style={{display:"block",width:"100%",height:"auto",maxWidth:"36rem",background:"#1c1723",border:"1px solid #675477",borderRadius:"4px"}} xmlns="http://www.w3.org/2000/svg"><title id="network-topology-title">Illustrative network topology</title><desc id="network-topology-desc">A gateway connects to a managed switch by an uplink. The switch connects to staff endpoints and wireless access points on separate logical VLANs. A monitoring system observes the switch.</desc><g fill="none" stroke="#bfa9d5" strokeWidth="1.7" strokeLinejoin="round"><path d="M180 51 V80"/><path d="M180 119 V141 H63 V163"/><path d="M180 141 V163"/><path d="M180 141 H297 V163"/></g><g><rect x="111" y="12" width="138" height="39" rx="4" fill="#30243e" stroke="#aa94c0"/><text x="180" y="35.5" textAnchor="middle" fill="#f0e8f6" fontSize="12" fontFamily="system-ui,sans-serif"><tspan x="180" dy="0">Gateway / firewall</tspan></text></g><g><rect x="111" y="80" width="138" height="39" rx="4" fill="#30243e" stroke="#aa94c0"/><text x="180" y="103.5" textAnchor="middle" fill="#f0e8f6" fontSize="12" fontFamily="system-ui,sans-serif"><tspan x="180" dy="0">Managed switch</tspan></text></g><g><rect x="12" y="163" width="102" height="44" rx="4" fill="#30243e" stroke="#aa94c0"/><text x="63" y="182" textAnchor="middle" fill="#f0e8f6" fontSize="12" fontFamily="system-ui,sans-serif"><tspan x="63" dy="0">Staff VLAN</tspan><tspan x="63" dy="14">Endpoints</tspan></text></g><g><rect x="129" y="163" width="102" height="44" rx="4" fill="#30243e" stroke="#aa94c0"/><text x="180" y="182" textAnchor="middle" fill="#f0e8f6" fontSize="12" fontFamily="system-ui,sans-serif"><tspan x="180" dy="0">Wireless VLAN</tspan><tspan x="180" dy="14">Access point</tspan></text></g><g><rect x="246" y="163" width="102" height="44" rx="4" fill="#30243e" stroke="#aa94c0"/><text x="297" y="182" textAnchor="middle" fill="#f0e8f6" fontSize="12" fontFamily="system-ui,sans-serif"><tspan x="297" dy="0">Management</tspan><tspan x="297" dy="14">Monitoring</tspan></text></g></svg><figcaption className="muted" style={{marginTop:".45rem",maxWidth:"63ch"}}>Illustrative topology for networking study: gateway, switching, VLAN segmentation, wireless access and monitoring. Not an employer network or a claim of designing a production deployment.</figcaption></figure></article>
<article className="job"><h3>Systems administration &amp; automation</h3><p>Windows environments, Active Directory, Microsoft Entra ID, access management and PowerShell and Bash scripting. Independent work with Linux, Docker and application hosting.</p></article>
<article className="job"><h3>Ongoing study</h3><p>Studying for the Cisco CCNA, with an emphasis on routing, switching, subnetting and network troubleshooting. Exploring Linux systems and AI inference infrastructure.</p></article>
</div>
</section>
<section id="engineering-projects" className="section" aria-labelledby="engineering-projects-heading">
<h2 id="engineering-projects-heading">Technical projects</h2>
<div className="jobs"><article className="job"><h3>Continuum</h3><p className="job-meta">Independent project · Self-hosted AI infrastructure</p><p>Experimenting with persistent agent services on Linux using Docker Compose and local model inference through Ollama. The project explores service isolation, resource constraints, persistent state, backups and recovery, and permission boundaries.</p><p>Focus: understanding the infrastructure required to run and maintain local AI services, rather than relying exclusively on hosted APIs.</p><figure style={{margin:"1rem 0",maxWidth:"46rem"}}><svg role="img" aria-labelledby="continuum-architecture-title continuum-architecture-desc" viewBox="0 0 360 270" style={{display:"block",width:"100%",height:"auto",maxWidth:"36rem",background:"#1c1723",border:"1px solid #675477",borderRadius:"4px"}} xmlns="http://www.w3.org/2000/svg"><title id="continuum-architecture-title">Continuum local AI architecture</title><desc id="continuum-architecture-desc">A Linux host runs Docker Compose services. The application communicates with the Ollama inference service and reads and writes persistent state. State can be backed up and exported.</desc><g fill="none" stroke="#bfa9d5" strokeWidth="1.7" strokeLinejoin="round"><path d="M180 50 V68"/><path d="M180 106 V116 H87 V126"/><path d="M180 116 H273 V126"/><path d="M162 148 H198"/><path d="M87 170 V202"/><path d="M162 224 H198"/></g><g><rect x="100" y="12" width="160" height="38" rx="4" fill="#30243e" stroke="#aa94c0"/><text x="180" y="35" textAnchor="middle" fill="#f0e8f6" fontSize="12" fontFamily="system-ui,sans-serif"><tspan x="180" dy="0">Linux host</tspan></text></g><g><rect x="100" y="68" width="160" height="38" rx="4" fill="#30243e" stroke="#aa94c0"/><text x="180" y="91" textAnchor="middle" fill="#f0e8f6" fontSize="12" fontFamily="system-ui,sans-serif"><tspan x="180" dy="0">Docker Compose</tspan></text></g><g><rect x="12" y="126" width="150" height="44" rx="4" fill="#30243e" stroke="#aa94c0"/><text x="87" y="145" textAnchor="middle" fill="#f0e8f6" fontSize="12" fontFamily="system-ui,sans-serif"><tspan x="87" dy="0">Continuum</tspan><tspan x="87" dy="14">Agent service</tspan></text></g><g><rect x="198" y="126" width="150" height="44" rx="4" fill="#30243e" stroke="#aa94c0"/><text x="273" y="145" textAnchor="middle" fill="#f0e8f6" fontSize="12" fontFamily="system-ui,sans-serif"><tspan x="273" dy="0">Ollama</tspan><tspan x="273" dy="14">Local inference</tspan></text></g><g><rect x="12" y="202" width="150" height="44" rx="4" fill="#30243e" stroke="#aa94c0"/><text x="87" y="221" textAnchor="middle" fill="#f0e8f6" fontSize="12" fontFamily="system-ui,sans-serif"><tspan x="87" dy="0">Persistent state</tspan><tspan x="87" dy="14">SQLite</tspan></text></g><g><rect x="198" y="202" width="150" height="44" rx="4" fill="#30243e" stroke="#aa94c0"/><text x="273" y="221" textAnchor="middle" fill="#f0e8f6" fontSize="12" fontFamily="system-ui,sans-serif"><tspan x="273" dy="0">Backups</tspan><tspan x="273" dy="14">and exports</tspan></text></g></svg><figcaption className="muted" style={{marginTop:".45rem",maxWidth:"63ch"}}>Simplified architecture of my independent Continuum project. Local inference and application services run in containers on Linux, with durable state and backup/export capabilities.</figcaption></figure></article></div>
</section>
<section id="experience" className="section" aria-labelledby="experience-heading">
<h2 id="experience-heading">Experience</h2>
<div className="jobs">
<article className="job">
<div><h3>Systems Analyst III / Automation Specialist</h3><p className="job-meta">Public sector · August 2026 to present</p>
<p>Build and test tools for staff training, intake, and compliance tracking. For the <Link href="/training.html">training system</Link>, I built assignment rules that check for previous assignments and completions, tested the individual, group, and all-staff paths, and built a separate workflow to issue PDF certificates after completion is verified.</p>
<p>Built an <Link href="/inventory.html">application inventory</Link> with a print view for compliance reviews. I also test public websites with a keyboard and WAVE, document fixes, and train staff on internal search and collaboration tools.</p>
</div></article>
<article className="job">
<div><h3>IT Support Specialist III</h3><p className="job-meta">Public sector · February 2024 to July 2026</p>
<p>Rebuilt the <Link href="/contracts.html">staff intranet and contract library</Link>. I redesigned navigation, organized contracts with metadata and views, and documented permissions and external sharing so site owners knew what to do. I also troubleshot guest access and supported staff working across multiple locations.</p>
</div></article>
<article className="job">
<div><h3>Microsoft 365 / SharePoint Consultant</h3><p className="job-meta">Independent consulting · June 2025 to present</p>
<p>Advise on who should have access, how to organize documents, and how to make sites easier to navigate. Help people choose a collaboration setup that fits how they work.</p>
</div></article>
<article className="job">
<div><h3>IT / Operations Support Specialist</h3><p className="job-meta">Private law firm · May 2020 to February 2024</p>
<p>Rebuilt the public website and managed the WordPress intranet. Supported employee accounts, devices, and the business applications staff used every day.</p>
</div></article>
</div></section>
<section id="skills" className="section" aria-labelledby="skills-heading">
<h2 id="skills-heading">Tools &amp; credentials</h2>
<p>Networking and systems: Fortinet, Cisco Meraki, Active Directory, Microsoft Entra ID, Windows, Linux, Docker, PowerShell and Bash. </p><p>Enterprise automation and development: Power Automate, SharePoint Online, SPFx, PnP PowerShell, Python, TypeScript, React and pytest.</p>
<p id="accessibility">Accessibility: WCAG 2.1 and 2.2, keyboard testing, WAVE, and accessible component design.</p>
<p>Fortinet NSE Level 3: Certified Associate · Career Essentials in System Administration.</p>
</section>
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
<section id="work" className="section"><h2>Projects</h2><p className="muted">Project notes and simplified simulations. They use sample records and aren’t copies of the internal tools.</p>
<ProjectList /></section>

</main><footer id="contact"><a href="mailto:caroline360@gmail.com">Email</a> · <a href="https://github.com/figgy-ops">GitHub</a> · <a href="https://www.linkedin.com/in/caroline-mclallen/">LinkedIn</a></footer></div>
    </div>
  );
}
