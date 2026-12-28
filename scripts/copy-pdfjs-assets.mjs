// The reader fetches these at run time: image decoders for scanned PDFs, plus fonts and character maps.
import {cp, mkdir, rm} from 'node:fs/promises';
const source = new URL('../node_modules/pdfjs-dist/', import.meta.url);
const target = new URL('../public/pdfjs/', import.meta.url);
await rm(target, {recursive: true, force: true});
await mkdir(target, {recursive: true});
await Promise.all(['wasm', 'cmaps', 'standard_fonts'].map(name => cp(new URL(name, source), new URL(name, target), {recursive: true})));
