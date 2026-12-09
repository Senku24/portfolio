import Link from "next/link";
import { codexiqCase as c } from "@/content/caseStudies";
import { Grain, GrainFilter } from "@/components/ui/Grain";
import { LogoSquare } from "@/components/ui/Logo";
import { ArrowIcon, BackIcon } from "@/components/ui/Icons";

export function CaseStudy() {
  return (
    <>
      <header className="cs-header">
        <Link href="/" className="blk cs-logo">
          <LogoSquare />
          <span className="wm-s">Nixon Paul<span className="sr-only-text">, home</span></span>
        </Link>
        <Link href="/#work" className="blk cs-back"><BackIcon />All work</Link>
      </header>
      <main id="main" className="wrap" style={{ paddingBottom: 48 }}>
        <GrainFilter />
        <section className="cs-hero page-in" aria-labelledby="cs-title">
          <Grain />
          <span className="p-cat"><i className="sq7" aria-hidden="true" />{c.label}</span>
          <h1 className="cs-h1" id="cs-title">{c.title}</h1>
          <p className="cs-pitch">{c.pitch}</p>
          <dl className="cs-facts">
            {c.facts.map((f) => (
              <div key={f.k}>
                <dt>{f.k}</dt>
                <dd>{f.href ? <a href={f.href} target="_blank" rel="noopener noreferrer">{f.v}</a> : f.v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="cs-split" aria-labelledby="cs-problem">
          <h2 className="cs-h2" id="cs-problem">The problem</h2>
          <div>{c.problem.map((p) => <p key={p} className="cs-p">{p}</p>)}</div>
        </section>

        <section style={{ paddingTop: 96 }} aria-labelledby="cs-how">
          <h2 className="cs-h2" id="cs-how">How it works</h2>
          <ol className="cs-steps">
            {c.steps.map((s) => (
              <li key={s.n}><span>{s.n}</span><span>{s.title}</span><span>{s.text}</span></li>
            ))}
          </ol>
        </section>

        <section className="cs-split" aria-labelledby="cs-decisions">
          <h2 className="cs-h2" id="cs-decisions">Decisions</h2>
          <div className="cs-decisions">
            {c.decisions.map((d) => (
              <div key={d.title} className="cs-decision"><span>{d.title}</span><span>{d.text}</span></div>
            ))}
          </div>
        </section>

        <section style={{ paddingTop: 96 }}>
          <Link href={c.next.href} className="cs-next">
            <Grain />
            <span className="cs-next-text">
              <span>Next project</span>
              <span>{c.next.title}</span>
              <span>{c.next.pitch}</span>
            </span>
            <span className="na" aria-hidden="true"><ArrowIcon size={18} /></span>
          </Link>
        </section>
      </main>
    </>
  );
}
