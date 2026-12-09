import { site } from "@/content/site";
import { SplitButton } from "@/components/ui/SplitButton";
import { DownloadIcon } from "@/components/ui/Icons";
import { Portrait } from "./Portrait";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <Portrait />
      <div className="hero-copy">
        <h1 className="hero-h1" id="hero-title">
          <span className="grey page-in">Interfaces, APIs, data, deploys.</span>
          <span className="page-in" style={{ animationDelay: ".12s" }}>I build all of it<span className="hero-sq" aria-hidden="true" /></span>
        </h1>
        <p className="lede page-in" style={{ animationDelay: ".22s" }}>
          I&apos;m Nixon, a software engineer in Gurugram. I take products from the first schema to the last deploy, and lately that means <strong>AI tools that show their sources</strong>.
        </p>
        <div className="hero-actions page-in" style={{ animationDelay: ".3s" }}>
          <SplitButton href="#work" variant="lime">See the work</SplitButton>
          <a href={site.resume} className="ul dl-link" download="Nixon-Paul-Resume.pdf">
            Resume, PDF
            <DownloadIcon />
          </a>
        </div>
      </div>
    </section>
  );
}
