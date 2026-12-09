import { site } from "@/content/site";

export function Footer({ home = true }: { home?: boolean }) {
  const p = home ? "" : "/";
  return (
    <footer className="footer">
      <span className="footer-name">Nixon Paul</span>
      <nav aria-label="Footer">
        <a href={`${p}#work`}>Work</a>
        <a href={`${p}#experience`}>Experience</a>
        <a href={site.resume} download="Nixon-Paul-Resume.pdf">Resume</a>
        <a href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href={`mailto:${site.email}`}>Email</a>
      </nav>
    </footer>
  );
}
