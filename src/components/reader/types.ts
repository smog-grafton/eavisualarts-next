import type { MutableRefObject } from "react";
import type { ReaderMode } from "@/lib/api";
export type Mode = ReaderMode;
export const labels: Record<Mode, string> = {
  flipbook: "Flipbook",
  pdf: "PDF",
};
export type Point = { page?: number; offset?: number };
export type Preferences = {
  backdrop: "light" | "dark";
  pdfFlow: "single" | "scroll";
  fit: "width" | "page";
  zoom: number;
};
export const defaults: Preferences = {
  backdrop: "light",
  pdfFlow: "scroll",
  fit: "width",
  zoom: 1,
};
export type LinkEntry = Point & { title: string; excerpt?: string };
export type DocumentInfo = {
  url: string;
  revision: string;
  cover?: boolean;
  toc?: LinkEntry[];
};
export type Mark = { page: number; label: string };
/** What this browser remembers about one document. */
export type Saved = {
  revision: string;
  mode: Mode;
  location: Point;
  preferences: Preferences;
  bookmarks: Mark[];
};
export type Jump = { at: Point; key: number; highlight?: string };
export type Engine = {
  turn: (direction: number) => void;
  search?: (
    term: string,
    signal: AbortSignal,
    publish: (entries: LinkEntry[], status: string) => void,
  ) => Promise<void>;
};
export type ViewProps = {
  mode: Mode;
  file: DocumentInfo;
  jump: Jump;
  preferences: Preferences;
  engine: MutableRefObject<Engine | null>;
  onPosition: (
    at: Point,
    percent: number,
    count: number,
    index: number,
  ) => void;
  onContents: (toc: LinkEntry[]) => void;
  onFail: (reason: string) => void;
  onReveal: () => void;
  update: (change: Partial<Preferences>) => void;
};
export const storageKey = (slug: string) => "eava-reader:" + slug;
/** Returns nothing when storage is blocked, or when the PDF was replaced since the last visit. */
export function readSaved(slug: string, revision: string): Saved | undefined {
  try {
    const saved = JSON.parse(
      localStorage.getItem(storageKey(slug)) ?? "null",
    ) as Saved | null;
    return saved?.revision === revision ? saved : undefined;
  } catch {
    return undefined;
  }
}
export const clamp = (n: number, min: number, max: number) =>
  Math.max(min, Math.min(max, n));
export function hit(text: string, term: string) {
  const i = text.toLocaleLowerCase().indexOf(term.toLocaleLowerCase());
  return i < 0
    ? null
    : {
        index: i,
        excerpt:
          (i > 36 ? "…" : "") +
          text.slice(Math.max(0, i - 36), i + term.length + 66).trim() +
          (i + term.length + 66 < text.length ? "…" : ""),
      };
}
