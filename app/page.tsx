import { Suspense } from "react";
import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { Nav } from "@/components/nav/Nav";
import { Hero } from "@/components/hero/Hero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GrainFilter } from "@/components/ui/Grain";
import { ProjectStack } from "@/components/work/ProjectStack";
import { ProjectCard } from "@/components/work/ProjectCard";
import { BuildsRow } from "@/components/builds/BuildsRow";
import { Experience } from "@/components/experience/Experience";
import { Toolkit } from "@/components/toolkit/Toolkit";
import { SayHi } from "@/components/contact/SayHi";
import { Footer } from "@/components/footer/Footer";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Nixon Paul",
  jobTitle: "Software Engineer",
  address: { "@type": "PostalAddress", addressLocality: "Gurugram", addressCountry: "IN" },
  email: `mailto:${site.email}`,
  url: site.url,
  sameAs: [site.github, site.linkedin, site.x],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav />
      <main id="main">
        <div className="wrap" id="top">
          <Hero />
          <section id="work" className="section" aria-labelledby="work-title">
            <SectionHeading
              n="01"
              title="Selected work"
              id="work-title"
              aside={<a href={site.allRepos} className="ul sec-aside-link" target="_blank" rel="noopener noreferrer">All 36 repositories on GitHub</a>}
            />
            <GrainFilter />
            <ProjectStack>
              {projects.map((p, i) => <ProjectCard key={p.slug} project={p} index={i} />)}
            </ProjectStack>
          </section>
          <section id="builds" style={{ paddingTop: 100 }} aria-labelledby="builds-title">
            <SectionHeading
              n="02"
              title="More builds"
              id="builds-title"
              aside={<span className="sec-aside">Smaller things, shipped on the side</span>}
            />
          </section>
        </div>
        <BuildsRow />
        <div className="wrap">
          <Experience />
          <Toolkit />
          <Suspense><SayHi /></Suspense>
        </div>
      </main>
      <Footer />
    </>
  );
}
