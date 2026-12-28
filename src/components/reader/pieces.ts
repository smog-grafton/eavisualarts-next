import { PDFDataRangeTransport } from "pdfjs-dist/legacy/build/pdf.mjs";

export const pieceSize = 524288;
/** Slow is fine, silent is not: a request is only given up when nothing at all has arrived for this long. */
const silence = 9000;
type Piece = { bytes: Uint8Array; total: number };

/** The same file through the website's own address, for when the CMS connection has stalled. See next.config.ts. */
const throughSite = (url: string) =>
  url.replace(/^.*\/resources\/([^/]+)\/document(?=\?|$)/, "/documents/$1");

async function request(url: string, begin: number, end: number, closed: AbortSignal): Promise<Piece> {
  const attempt = new AbortController();
  const stop = () => attempt.abort();
  let timer = 0;
  const heard = () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(stop, silence);
  };
  if (closed.aborted) stop();
  closed.addEventListener("abort", stop);
  try {
    heard();
    const response = await fetch(url, {
      headers: { Range: `bytes=${begin}-${end - 1}` },
      signal: attempt.signal,
    });
    if (!response.ok || !response.body) throw new Error(`Document answered ${response.status}`);
    const chunks: Uint8Array[] = [];
    let size = 0;
    const reader = response.body.getReader();
    for (;;) {
      heard();
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value);
      size += value.length;
    }
    const bytes = new Uint8Array(size);
    let at = 0;
    for (const chunk of chunks) {
      bytes.set(chunk, at);
      at += chunk.length;
    }
    // A server that ignores the range sends the whole file.
    if (response.status !== 206) return { bytes: bytes.slice(begin, end), total: size };
    const total = Number(response.headers.get("Content-Range")?.split("/")[1]);
    if (!total || size !== Math.min(end, total) - begin) throw new Error("Document arrived incomplete");
    return { bytes, total };
  } finally {
    window.clearTimeout(timer);
    closed.removeEventListener("abort", stop);
  }
}

/** `routes` lists the addresses to try. One that fails moves to the back, so the next piece starts with the one that works. */
async function piece(routes: string[], begin: number, end: number, closed: AbortSignal): Promise<Piece> {
  let problem: unknown;
  for (let attempt = 0; attempt < 3 && !closed.aborted; attempt++) {
    const route = routes[0];
    try {
      return await request(route, begin, end, closed);
    } catch (e) {
      problem = e;
      if (routes[0] === route) routes.push(routes.shift()!);
    }
  }
  throw problem;
}

class Pieces extends PDFDataRangeTransport {
  constructor(
    private routes: string[],
    first: Piece,
    private closed: AbortSignal,
    private failed: (e: unknown) => void,
  ) {
    super(first.total, first.bytes);
  }
  requestDataRange(begin: number, end: number) {
    piece(this.routes, begin, end, this.closed)
      .then(({ bytes }) => {
        if (!this.closed.aborted) this.onDataRange(begin, bytes);
      })
      .catch((e) => {
        if (!this.closed.aborted) this.failed(e);
      });
  }
}

/** Opens a PDF a piece at a time. Any piece that stalls is asked for again instead of being waited on forever. */
export async function openPieces(url: string, closed: AbortSignal, failed: (e: unknown) => void) {
  const routes = [url, throughSite(url)];
  const first = await piece(routes, 0, pieceSize, closed);
  return first.bytes.length >= first.total
    ? { data: first.bytes }
    : { range: new Pieces(routes, first, closed, failed) };
}
