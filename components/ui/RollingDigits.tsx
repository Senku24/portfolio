const STRIP = "0123456789".split("");

/** Every number that changes on screen uses this: each digit is a 0–9 strip translated by -n em. */
export function RollingDigits({ value }: { value: string }) {
  const chars = value.split("");
  return (
    <span className="tabular inline-flex">
      <span className="sr-only-text">{value}</span>
      <span aria-hidden="true" className="inline-flex">
        {chars.map((c, i) => {
          const key = chars.length - i; // keyed from the right so units stay put when the length changes
          if (c >= "0" && c <= "9") {
            return (
              <span key={key} className="roll">
                <span style={{ transform: `translateY(${-Number(c)}em)` }}>
                  {STRIP.map((d) => <span key={d}>{d}</span>)}
                </span>
              </span>
            );
          }
          return <span key={key} className="roll-ch">{c}</span>;
        })}
      </span>
    </span>
  );
}
