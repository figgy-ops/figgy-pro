import type { Metadata } from "next";
import Link from "next/link";
import ProjectList from "./project-list";
import "./portfolio-home.css";

const title = "Caroline McLallen | Power Automate & SharePoint Portfolio";
const description =
  "I’m a systems analyst in Austin. Try a Power Automate training workflow, explore a SharePoint Framework demo, and see my work in web accessibility.";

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
<header className="mast"><nav aria-label="Main"><a href="#skills">Skills</a><a href="#demos">Demos</a><a href="#work">Projects</a><a href="#experience">Experience</a><a href="#contact">Contact</a></nav></header>
<main id="main" tabIndex={-1}><span id="content" /><div className="intro"><div><h1 id="top">Caroline McLallen</h1><p>I’m a systems analyst in Austin. I build Power Automate workflows and SharePoint applications, and test websites for accessibility.</p><p className="hero-contacts"><a href="mailto:caroline360@gmail.com">Email</a><a href="https://www.linkedin.com/in/caroline-mclallen/">LinkedIn</a><a href="https://github.com/figgy-ops">GitHub</a></p></div><div className="index-mark" aria-hidden="true"><span>C / M</span></div></div>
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
<p>Power Automate, SharePoint Online, SPFx, PnP PowerShell, Microsoft Entra ID, React, TypeScript, Python, and pytest.</p>
<p id="accessibility">Accessibility: WCAG 2.1 and 2.2, keyboard testing, WAVE, and accessible component design.</p>
<p>Fortinet NSE Level 3: Certified Associate · Career Essentials in System Administration.</p>
</section>
</main><footer id="contact"><a href="mailto:caroline360@gmail.com">Email</a> · <a href="https://github.com/figgy-ops">GitHub</a> · <a href="https://www.linkedin.com/in/caroline-mclallen/">LinkedIn</a></footer></div>
    </div>
  );
}
