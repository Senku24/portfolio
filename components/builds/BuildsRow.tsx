import { builds, langColor } from "@/content/builds";
import { Marquee } from "@/components/ui/Marquee";
import { UpRightIcon } from "@/components/ui/Icons";

export function BuildsRow() {
  return (
    <Marquee
      className="builds-row mq-pad"
      items={builds}
      durationS={60}
      label="More builds"
      render={(b, hidden) => (
        <a
          href={b.href}
          className="bc"
          target="_blank"
          rel="noopener noreferrer"
          aria-hidden={hidden || undefined}
          tabIndex={hidden ? -1 : undefined}
          data-dup={hidden || undefined}
        >
          <span className="bc-top">
            <span className="bc-lang"><i style={{ background: langColor[b.lang] }} aria-hidden="true" />{b.lang}</span>
            <UpRightIcon className="ra" />
          </span>
          <span className="bc-name">{b.name}</span>
          <span className="bc-desc">{b.desc}</span>
        </a>
      )}
    />
  );
}
