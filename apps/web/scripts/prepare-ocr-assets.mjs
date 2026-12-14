import { mkdir, copyFile, cp } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

const require = createRequire(import.meta.url);
const data = dirname(require.resolve("@tesseract.js-data/eng/package.json"));
const assets = new URL("../public/ocr/",import.meta.url);
await mkdir(assets,{recursive:true});
await copyFile(join(data,"4.0.0_best_int","eng.traineddata.gz"),new URL("eng.traineddata.gz",assets));
const pdf = dirname(require.resolve("pdfjs-dist/package.json"));
await cp(join(pdf,"wasm"),new URL("pdf-wasm/",assets),{recursive:true});
