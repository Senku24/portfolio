import Image from "next/image";
import { certification, education, jobs } from "@/content/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <SectionHeading n="03" title="Experience" tight id="experience-title" />
      <div className="jobs">
        {jobs.map((j) => (
          <article key={j.company} className="job">
            <div className="job-main">
              <div className="job-co">
                <span className="logo-tile" style={{ background: j.logoBg }}>
                  <Image
                    src={j.logo}
                    alt={`${j.company} logo`}
                    width={j.logoFill ? 44 : 30}
                    height={j.logoFill ? 44 : 30}
                    style={{ width: j.logoFill ? 44 : 30, height: j.logoFill ? 44 : 30, objectFit: j.logoFill ? "cover" : "contain" }}
                  />
                </span>
                <h3 className="job-name">{j.company}</h3>
              </div>
              <p className="job-sum">{j.summary}</p>
              <div className="job-role">
                <span>{j.role}</span>
                <span>{j.dates}</span>
              </div>
            </div>
            <div className="job-points">
              <h4>What I worked on</h4>
              <ul>
                {j.points.map((p) => (
                  <li key={p.text}><i style={{ background: p.dot }} aria-hidden="true" />{p.text}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
        <div className="creds">
          <div className="cred">
            <span className="cred-tile">
              <Image src={education.logo} alt="Vellore Institute of Technology crest" width={44} height={44} />
            </span>
            <span className="cred-text"><span>{education.label}</span><span>{education.title}</span><span>{education.detail}</span></span>
          </div>
          <div className="cred">
            <span className="cred-tile">
              <svg width="26" height="26" viewBox="0 0 24 24" role="img" aria-label="Microsoft logo">
                <rect x="1" y="1" width="10" height="10" fill="#F25022" />
                <rect x="13" y="1" width="10" height="10" fill="#7FBA00" />
                <rect x="1" y="13" width="10" height="10" fill="#00A4EF" />
                <rect x="13" y="13" width="10" height="10" fill="#FFB900" />
              </svg>
            </span>
            <span className="cred-text"><span>{certification.label}</span><span>{certification.title}</span><span>{certification.detail}</span></span>
          </div>
        </div>
      </div>
    </section>
  );
}
