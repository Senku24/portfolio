import { exploring, toolColumns, usedInLabel, type Tool } from "@/content/toolkit";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Marquee } from "@/components/ui/Marquee";

function ToolIcon({ tool }: { tool: Tool }) {
  if (tool.icon) {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" role="img" aria-label={`${tool.name} logo`}>
        <path d={tool.icon.path} fill={tool.icon.hex} />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0E0E0D" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={tool.stroke} />
    </svg>
  );
}

export function Toolkit() {
  return (
    <section id="toolkit" className="section" aria-labelledby="toolkit-title">
      <SectionHeading n="04" title="Toolkit" tight id="toolkit-title" aside={<span className="sec-aside">Each tool, and where I used it</span>} />
      <div className="tk">
        {toolColumns.map((col, ci) => (
          <div key={ci} className="tk-col">
            {col.groups.map((g) => (
              <div key={g.name} className="tk-group">
                <div className="tk-head">
                  <h3>{g.name}</h3>
                  <span>{g.tools.length}</span>
                </div>
                <ul className="tk-list">
                  {g.tools.map((t) => (
                    <li key={t.name} className="tr">
                      <ToolIcon tool={t} />
                      <span className="tr-name">{t.name}</span>
                      {t.usedIn.length > 0 && (
                        <span className="tu" title={t.usedIn.join(", ")}>
                          <span className="sr-only-text">Used in: </span>{usedInLabel(t.usedIn)}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            {col.exploring && (
              <div className="explore">
                <div className="explore-head">
                  <h3><i className="sq7" aria-hidden="true" />Exploring now</h3>
                  <span>Not shipped yet</span>
                </div>
                <div className="explore-rows">
                  {exploring.map((row, ri) => (
                    <Marquee
                      key={ri}
                      items={row}
                      durationS={ri === 0 ? 30 : 36}
                      reverse={ri === 1}
                      gap={8}
                      render={(x, hidden) => (
                        <span className="xpill" aria-hidden={hidden || undefined} data-dup={hidden || undefined}>{x}</span>
                      )}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
