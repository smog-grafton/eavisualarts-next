"use client";
import Link from "@/components/link";
import dynamic from "next/dynamic";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Maximize,
  Minimize,
  Minus,
  Plus,
  Search,
  Settings2,
  Trash2,
  X,
} from "lucide-react";
import type { ReaderInfo } from "@/lib/api";
import {
  clamp,
  defaults,
  labels,
  readSaved,
  storageKey,
  type DocumentInfo,
  type Engine,
  type Jump,
  type LinkEntry,
  type Mode,
  type Point,
  type Preferences,
  type Saved,
} from "./types";
import { ReadingSettings } from "./Settings";
import styles from "./reader.module.css";
const PdfView = dynamic(() => import("./PdfView"), { ssr: false });
type Props = {
  slug: string;
  title: string;
  reader: ReaderInfo;
  downloadUrl: string | null;
  requested?: string;
  initialPage?: number;
};
type Panel = "Contents" | "Search" | "Bookmarks" | "Reading settings";
function Tool({
  name,
  children,
  action,
}: {
  name: string;
  children: ReactNode;
  action: () => void;
}) {
  return (
    <button type="button" onClick={action} aria-label={name} title={name}>
      {children}
    </button>
  );
}
/** The saved place lives in this browser, so the session starts only after the page has loaded there. */
export function Reader(props: Props) {
  const [saved, setSaved] = useState<{ entry?: Saved }>();
  useEffect(() => {
    setSaved({ entry: readSaved(props.slug, props.reader.revision) });
  }, [props.slug, props.reader.revision]);
  if (!saved)
    return (
      <div className={styles.shell} data-backdrop="light">
        <div className={styles.loading} role="status">
          Opening {props.title}…
        </div>
      </div>
    );
  return <Session {...props} saved={saved.entry} />;
}
function Session({
  slug,
  title,
  reader,
  downloadUrl,
  requested,
  initialPage,
  saved,
}: Props & { saved?: Saved }) {
  const { modes } = reader;
  const path = "/learning/" + slug;
  const [file] = useState<DocumentInfo>({
    url: reader.document_url,
    revision: reader.revision,
    cover: reader.starts_with_cover,
    toc: reader.toc,
  });
  const [initial] = useState(() => ({
    mode:
      [requested, saved?.mode, reader.preferred, ...modes]
        .map((m) => m as Mode)
        .find((m) => modes.includes(m)) ?? modes[0],
    at: initialPage ? { page: initialPage } : (saved?.location ?? {}),
    preferences: {
      ...defaults,
      ...(innerWidth >= 760 ? { fit: "page" as const } : {}),
      ...saved?.preferences,
    },
  }));
  const [mode, select] = useState<Mode>(initial.mode);
  const [preferences, prefs] = useState<Preferences>(initial.preferences);
  const [jump, setJump] = useState<Jump>({ at: initial.at, key: 0 });
  const [point, track] = useState<{ at: Point; index: number; count: number }>({
    at: initial.at,
    index: 1,
    count: 0,
  });
  const [marks, setMarks] = useState(saved?.bookmarks ?? []);
  const [toc, contents] = useState<LinkEntry[]>([]);
  const [panel, show] = useState<Panel>();
  const [visible, display] = useState(true);
  const [full, setFull] = useState(false);
  const [fault, fail] = useState("");
  const [reload, retry] = useState(0);
  const [note, notify] = useState("");
  const [term, query] = useState("");
  const [hits, results] = useState<LinkEntry[]>([]);
  const [status, report] = useState("");
  const [number, edit] = useState<string>();
  const ref = useRef<HTMLDivElement>(null);
  const drawer = useRef<HTMLDialogElement>(null);
  const tools = useRef<Engine | null>(null);
  const hideTimer = useRef(0);
  const update = useCallback(
    (diff: Partial<Preferences>) =>
      prefs((previous) => ({ ...previous, ...diff })),
    [],
  );
  const onPosition = useCallback(
    (at: Point, _percentage: number, count: number, index: number) =>
      track({ at, count, index }),
    [],
  );
  useEffect(() => {
    if (!point.count || fault) return;
    const entry: Saved = {
      revision: reader.revision,
      mode,
      location: point.at,
      preferences,
      bookmarks: marks,
    };
    const store = () => {
      try {
        localStorage.setItem(storageKey(slug), JSON.stringify(entry));
      } catch {}
    };
    const timer = window.setTimeout(store, 400);
    window.addEventListener("pagehide", store);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("pagehide", store);
    };
  }, [point, preferences, marks, mode, fault, slug, reader.revision]);
  const reveal = useCallback(() => {
    display(true);
    clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => {
      if (
        !ref.current?.querySelector(
          "input:focus,button:focus-visible,a:focus-visible",
        )
      )
        display(false);
    }, 3400);
  }, []);
  const toggle = useCallback(() => {
    if (visible) display(false);
    else reveal();
  }, [visible, reveal]);
  useEffect(() => {
    reveal();
    return () => clearTimeout(hideTimer.current);
  }, [reveal, mode, panel]);
  useEffect(() => {
    if (!note) return;
    const id = setTimeout(() => notify(""), 3500);
    return () => clearTimeout(id);
  }, [note]);
  useEffect(() => {
    if (panel) drawer.current?.showModal();
    else drawer.current?.close();
  }, [panel]);
  useEffect(() => {
    if (point.count || fault) return;
    const t = setTimeout(
      () => fail("This document took too long to load."),
      45000,
    );
    return () => clearTimeout(t);
  }, [point.count, mode, reload, fault]);
  function go(at: Point, highlight?: string) {
    setJump((j) => ({ at, key: j.key + 1, highlight }));
    edit(undefined);
    show(undefined);
    reveal();
  }
  function switchTo(next: Mode, at: Point = point.at, highlight?: string) {
    if (mode !== next) {
      select(next);
      track({ at, count: 0, index: at.page ?? 1 });
      fail("");
      window.history.replaceState(
        window.history.state,
        "",
        path + "/read?format=" + next,
      );
    }
    go(at, highlight);
  }
  const turn = useCallback((direction: number) => {
    if (drawer.current?.open) return;
    tools.current?.turn(direction);
    edit(undefined);
  }, []);
  const fullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await ref.current?.requestFullscreen();
    } catch {
      notify("Fullscreen is not available in this browser.");
    }
  }, []);
  useEffect(() => {
    const changed = () => setFull(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", changed);
    return () => document.removeEventListener("fullscreenchange", changed);
  }, []);
  useEffect(() => {
    const keyDown = (event: KeyboardEvent) => {
      if (
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        panel ||
        event.target instanceof HTMLInputElement
      )
        return;
      if (
        ["ArrowRight", "PageDown", "ArrowLeft", "PageUp"].includes(event.key)
      ) {
        event.preventDefault();
        turn(["ArrowRight", "PageDown"].includes(event.key) ? 1 : -1);
      }
      if (event.key === "Escape" || event.key === "Tab") reveal();
      if (event.key === " " && event.target === document.body) {
        event.preventDefault();
        toggle();
      }
      if (event.key === "f") void fullscreen();
    };
    window.addEventListener("keydown", keyDown);
    return () => window.removeEventListener("keydown", keyDown);
  }, [panel, turn, toggle, reveal, fullscreen]);
  useEffect(() => {
    const engine = tools.current;
    if (panel !== "Search" || !term.trim() || !engine?.search) return;
    const control = new AbortController();
    const t = setTimeout(() => {
      results([]);
      report("Searching…");
      void engine.search!(term.trim(), control.signal, (found, message) => {
        if (control.signal.aborted) return;
        results([...found]);
        report(message);
      }).catch(() => {
        if (!control.signal.aborted)
          report("Search was interrupted. Please try again.");
      });
    }, 320);
    return () => {
      clearTimeout(t);
      control.abort();
    };
  }, [panel, term, mode]);
  const page = point.index;
  const marked = marks.some((m) => m.page === page);
  function toggleMark(target = page) {
    const exists = marks.some((m) => m.page === target);
    setMarks(
      exists
        ? marks.filter((m) => m.page !== target)
        : [...marks, { page: target, label: "Page " + target }].sort(
            (a, b) => a.page - b.page,
          ),
    );
    notify(exists ? "Bookmark removed" : `Page ${target} bookmarked`);
  }
  const previews = reader.previews;
  const chrome = visible || !!panel || !!fault || !point.count;
  return (
    <div
      ref={ref}
      className={styles.shell}
      data-backdrop={preferences.backdrop}
      data-chrome={chrome}
      onPointerMove={(e) => {
        if (
          e.pointerType === "mouse" &&
          (e.clientY < 62 || e.clientY > innerHeight - 80)
        )
          reveal();
      }}
      onFocus={reveal}
    >
      <div className={styles.stage} key={reload} data-mode={mode}>
        {fault ? (
          <div className={styles.notice} role="alert">
            <BookOpen aria-hidden="true" />
            <h2>We couldn’t open this view</h2>
            <p>{fault}</p>
            <div>
              <button
                type="button"
                onClick={() => {
                  fail("");
                  track({ ...point, count: 0 });
                  retry((n) => n + 1);
                  go(point.at);
                }}
              >
                Try again
              </button>
              {modes
                .filter((m) => m !== mode)
                .map((m) => (
                  <button key={m} type="button" onClick={() => switchTo(m)}>
                    Open the {labels[m]} view
                  </button>
                ))}
              {downloadUrl && <a href={downloadUrl}>Download PDF</a>}
            </div>
          </div>
        ) : (
          <PdfView
            mode={mode}
            file={file}
            jump={jump}
            preferences={preferences}
            engine={tools}
            onPosition={onPosition}
            onFail={fail}
            onContents={contents}
            onReveal={toggle}
            update={update}
          />
        )}
        {!point.count && !fault ? (
          <div className={styles.loading} role="status">
            Preparing the {labels[mode]} view…
          </div>
        ) : null}
      </div>
      <div className={styles.top} onPointerEnter={reveal}>
        <Link href={path} aria-label="Back to the resource">
          <ArrowLeft aria-hidden="true" />
        </Link>
        <h1>{title}</h1>
        {modes.length > 1 && (
          <div className={styles.modes} role="group" aria-label="Read as">
            {modes.map((m) => (
              <button
                key={m}
                type="button"
                aria-pressed={m === mode}
                onClick={() => {
                  if (m !== mode) switchTo(m);
                }}
              >
                {labels[m]}
              </button>
            ))}
          </div>
        )}
        <Tool name="Contents" action={() => show("Contents")}>
          <LayoutGrid aria-hidden="true" />
        </Tool>
        <Tool name="Search this document" action={() => show("Search")}>
          <Search aria-hidden="true" />
        </Tool>
        <Tool name="Bookmarks" action={() => show("Bookmarks")}>
          {marked ? (
            <BookmarkCheck aria-hidden="true" />
          ) : (
            <Bookmark aria-hidden="true" />
          )}
        </Tool>
        <Tool name="Reading settings" action={() => show("Reading settings")}>
          <Settings2 aria-hidden="true" />
        </Tool>
        <Tool
          name={full ? "Exit fullscreen" : "Fullscreen"}
          action={() => void fullscreen()}
        >
          {full ? (
            <Minimize aria-hidden="true" />
          ) : (
            <Maximize aria-hidden="true" />
          )}
        </Tool>
      </div>
      {point.count > 0 && !fault ? (
        <div className={styles.dock} onPointerEnter={reveal}>
          <Tool name="Previous page" action={() => turn(-1)}>
            <ChevronLeft aria-hidden="true" />
          </Tool>
          <div className={styles.location}>
            <input
              aria-label="Go to page"
              type="text"
              inputMode="numeric"
              value={number ?? page}
              onFocus={(e) => e.target.select()}
              onChange={(e) =>
                edit(e.target.value.replace(/\D/g, "").slice(0, 6))
              }
              onKeyDown={(e) => {
                if (e.key === "Enter") e.currentTarget.blur();
              }}
              onBlur={() => {
                if (number) go({ page: clamp(Number(number), 1, point.count) });
                edit(undefined);
              }}
            />
            <span>/ {point.count}</span>
          </div>
          <input
            className={styles.range}
            aria-label="Reading position"
            type="range"
            min={1}
            max={point.count}
            value={page}
            style={{ "--at": `${point.count > 1 ? (100 * (page - 1)) / (point.count - 1) : 100}%` } as CSSProperties}
            onChange={(e) => go({ page: +e.target.value })}
          />
          {mode === "pdf" && (
            <>
              <Tool
                name="Zoom out"
                action={() =>
                  update({ zoom: clamp(preferences.zoom - 0.25, 0.5, 4) })
                }
              >
                <Minus aria-hidden="true" />
              </Tool>
              <Tool
                name="Zoom in"
                action={() =>
                  update({ zoom: clamp(preferences.zoom + 0.25, 0.5, 4) })
                }
              >
                <Plus aria-hidden="true" />
              </Tool>
            </>
          )}
          <Tool name="Next page" action={() => turn(1)}>
            <ChevronRight aria-hidden="true" />
          </Tool>
        </div>
      ) : null}
      {note && (
        <p role="status" className={styles.toast}>
          {note}
        </p>
      )}
      <dialog
        ref={drawer}
        className={styles.drawer}
        aria-label={panel ?? "Reader menu"}
        onCancel={() => show(undefined)}
        onClick={(e) => {
          if (
            e.target === drawer.current &&
            e.clientX < drawer.current.getBoundingClientRect().left
          )
            show(undefined);
        }}
      >
        <div className={styles.drawerTitle}>
          <h2>{panel}</h2>
          <Tool name="Close panel" action={() => show(undefined)}>
            <X aria-hidden="true" />
          </Tool>
        </div>
        {panel === "Reading settings" && (
          <ReadingSettings
            {...{ mode, modes, preferences, update, switchTo }}
            download={downloadUrl}
          />
        )}
        {panel === "Contents" && (
          <>
            {toc.map(({ title: heading, page: target }, i) => (
              <button
                type="button"
                className={styles.entry}
                key={i}
                onClick={() => go({ page: target })}
              >
                {heading}
                <small>{target}</small>
              </button>
            ))}
            {previews ? (
              <div className={styles.pages}>
                {Array.from({ length: previews.count }, (_, i) => i + 1).map(
                  (n) => (
                    <button
                      type="button"
                      key={n}
                      aria-label={"Go to page " + n}
                      aria-current={n === page ? "page" : undefined}
                      onClick={() => go({ page: n })}
                    >
                      {/* Small generated previews, already sized for this grid. */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={previews.url.replace("{page}", String(n))}
                        alt=""
                        loading="lazy"
                        style={{ aspectRatio: reader.page_ratio ?? 0.707 }}
                      />
                      <span>{n}</span>
                    </button>
                  ),
                )}
              </div>
            ) : (
              !toc.length && (
                <p>
                  This document has no chapter list. Use the page slider to move
                  through it.
                </p>
              )
            )}
          </>
        )}
        {panel === "Bookmarks" && (
          <>
            <button
              type="button"
              className={styles.action}
              disabled={!point.count}
              onClick={() => toggleMark()}
            >
              {marked ? `Remove bookmark on page ${page}` : `Bookmark page ${page}`}
            </button>
            {!marks.length && (
              <p>Bookmarks and your place are kept in this browser.</p>
            )}
            {marks.map((m) => (
              <div key={m.page} className={styles.mark}>
                <button
                  type="button"
                  className={styles.entry}
                  onClick={() => go({ page: m.page })}
                >
                  {m.label}
                </button>
                <Tool
                  name={"Delete bookmark on page " + m.page}
                  action={() => toggleMark(m.page)}
                >
                  <Trash2 aria-hidden="true" />
                </Tool>
              </div>
            ))}
          </>
        )}
        {panel === "Search" && (
          <>
            <input
              autoFocus
              type="search"
              placeholder="Find a word or phrase"
              aria-label="Find in this document"
              maxLength={150}
              value={term}
              onChange={(e) => query(e.target.value)}
            />
            <p role="status">{term ? status : ""}</p>
            {term &&
              hits.map(({ title: heading, excerpt, ...at }, i) => (
                <button
                  type="button"
                  key={i}
                  className={styles.hit}
                  onClick={() => switchTo("pdf", at, term.trim())}
                >
                  <strong>{heading}</strong>
                  <span>{excerpt}</span>
                </button>
              ))}
          </>
        )}
      </dialog>
    </div>
  );
}
