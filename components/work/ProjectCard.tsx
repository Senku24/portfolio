import { Suspense, type CSSProperties } from "react";
import type { Project } from "@/content/projects";
import { SplitButton } from "@/components/ui/SplitButton";
import { Notch } from "@/components/ui/Notch";
import { Grain } from "@/components/ui/Grain";
import { GitHubIcon, StarIcon } from "@/components/ui/Icons";
import { DeadAirDemo } from "./demos/DeadAirDemo";
import { CodexDemo } from "./demos/CodexDemo";
import { DentalDemo } from "./demos/DentalDemo";
import { PolifyDemo } from "./demos/PolifyDemo";
import { NotchPromptDemo } from "./demos/NotchPromptDemo";
import { InterviewDemo } from "./demos/InterviewDemo";

const demos = {
  deadair: DeadAirDemo, codex: CodexDemo, dental: DentalDemo,
  polify: PolifyDemo, notchprompt: NotchPromptDemo, interview: InterviewDemo,
} as const;

export function ProjectCard({ project: p, index }: { project: Project; index: number }) {
  const Demo = demos[p.demo];
  const titleId = `p-${p.slug}`;
  return (
    <article
      className="plate"
      data-plate=""
      aria-labelledby={titleId}
      style={{ top: 84 + index * 14, background: p.color } as CSSProperties}
    >
      <Grain />
      <div className="pin">
        <div className="p-copy">
          <span className="p-cat"><i className="sq7" aria-hidden="true" />{p.category}</span>
          <h3 className="p-title" id={titleId}>{p.title}</h3>
          <p className="p-pitch">{p.pitch}</p>
          <p className="p-desc">{p.description}</p>
          <div className="p-chips">
            {p.chips.map((c) => <span key={c}>{c}</span>)}
          </div>
          <div className="p-links">
            {p.live ? (
              <>
                <SplitButton href={p.live} variant="lime" ariaLabel={`Visit the live ${p.title} site`}>Visit live site</SplitButton>
                <a href={p.github} className="icon-btn icon-btn-dark" target="_blank" rel="noopener noreferrer" aria-label={`${p.title} on GitHub, opens in a new tab`}><GitHubIcon size={22} /></a>
              </>
            ) : p.caseStudy ? (
              <>
                <SplitButton href={p.caseStudy} variant="ghost">Read the case study</SplitButton>
                <a href={p.github} className="ul ul-dark" target="_blank" rel="noopener noreferrer">GitHub ↗<span className="sr-only-text"> (opens in a new tab)</span></a>
              </>
            ) : (
              <SplitButton href={p.github} variant="ghost" ariaLabel={`View ${p.title} on GitHub`}>View on GitHub</SplitButton>
            )}
          </div>
        </div>
        <div className="p-demo">
          <Suspense><Demo /></Suspense>
        </div>
      </div>
      <Notch>
        <span style={p.demo === "codex" ? { display: "flex", alignItems: "center", gap: 5 } : undefined}>
          {p.demo === "codex" && <StarIcon />}
          {p.notch[0]}
        </span>
        <span className="muted">{p.notch[1]}</span>
      </Notch>
    </article>
  );
}
