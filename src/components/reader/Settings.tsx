import { labels, type Mode, type Preferences } from "./types";
import s from "./reader.module.css";
type Props = {
  mode: Mode;
  modes: Mode[];
  preferences: Preferences;
  download?: string | null;
  update: (diff: Partial<Preferences>) => void;
  switchTo: (mode: Mode) => void;
};
export function ReadingSettings({
  mode,
  modes,
  preferences: p,
  download,
  update,
  switchTo,
}: Props) {
  const option = (label: string, active: boolean, action: () => void) => (
    <button key={label} type="button" aria-pressed={active} onClick={action}>
      {label}
    </button>
  );
  return (
    <div className={s.settings}>
      {modes.length > 1 && (
        <fieldset>
          <legend>Read as</legend>
          <div>
            {modes.map((m) => option(labels[m], m === mode, () => switchTo(m)))}
          </div>
        </fieldset>
      )}
      {mode === "pdf" ? (
        <>
          <fieldset>
            <legend>Page layout</legend>
            <div>
              {option("Continuous", p.pdfFlow === "scroll", () =>
                update({ pdfFlow: "scroll" }),
              )}
              {option("Single page", p.pdfFlow === "single", () =>
                update({ pdfFlow: "single" }),
              )}
            </div>
          </fieldset>
          <fieldset>
            <legend>Page size</legend>
            <div>
              {option("Fit width", p.fit === "width" && p.zoom === 1, () =>
                update({ fit: "width", zoom: 1 }),
              )}
              {option("Fit page", p.fit === "page" && p.zoom === 1, () =>
                update({ fit: "page", zoom: 1 }),
              )}
            </div>
          </fieldset>
          <label>
            Zoom
            <output>{Math.round(p.zoom * 100)}%</output>
            <input
              type="range"
              aria-label="Zoom"
              min={0.5}
              max={4}
              step={0.25}
              value={p.zoom}
              onChange={(e) => update({ zoom: +e.target.value })}
            />
          </label>
        </>
      ) : (
        <p>
          Drag a corner, swipe or tap the edge of a page to turn it. Choose PDF
          to zoom in or select text.
        </p>
      )}
      <fieldset>
        <legend>Background</legend>
        <div>
          {option("Light", p.backdrop === "light", () =>
            update({ backdrop: "light" }),
          )}
          {option("Dark", p.backdrop === "dark", () =>
            update({ backdrop: "dark" }),
          )}
        </div>
      </fieldset>
      {download && (
        <a className={s.action} href={download}>
          Download PDF
        </a>
      )}
    </div>
  );
}
