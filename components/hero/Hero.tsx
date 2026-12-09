import { site } from "@/content/site";
import { SplitButton } from "@/components/ui/SplitButton";
import { DownloadIcon, GitHubIcon, LinkedInIcon } from "@/components/ui/Icons";
import { Portrait } from "./Portrait";

const focus = ["Full-stack developer", "AI builder", "SaaS"];

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <Portrait />
      <div className="hero-copy">
        <p className="hero-eyebrow page-in"><i aria-hidden="true" />{site.location}</p>
        <h1 className="hero-h1" id="hero-title">
          <span className="hero-name page-in" style={{ animationDelay: ".06s" }}>{site.name}<span className="hero-sq" aria-hidden="true" /></span>
          <span className="hero-role page-in" style={{ animationDelay: ".12s" }}>{site.role}</span>
        </h1>
        <ul className="hero-tags page-in" style={{ animationDelay: ".18s" }} aria-label="Focus">
          {focus.map((f) => <li key={f}>{f}</li>)}
        </ul>
        <p className="lede page-in" style={{ animationDelay: ".24s" }}>
          Building full-stack products, AI-powered tools, and SaaS systems that <strong>people actually use</strong>.
        </p>
        <div className="hero-actions page-in" style={{ animationDelay: ".3s" }}>
          <div className="hero-cta">
            <SplitButton href="#work" variant="lime">See the work</SplitButton>
            <span className="hero-social">
              <a href={site.github} className="icon-btn" target="_blank" rel="noopener noreferrer" aria-label="GitHub, opens in a new tab"><GitHubIcon size={24} /></a>
              <a href={site.linkedin} className="icon-btn" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn, opens in a new tab"><LinkedInIcon size={24} /></a>
            </span>
          </div>
          <a href={site.resume} className="ul dl-link" download="Nixon-Paul-Resume.pdf">
            Resume, PDF
            <DownloadIcon />
          </a>
        </div>
      </div>
    </section>
  );
}
