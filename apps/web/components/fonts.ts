import { Atkinson_Hyperlegible_Next, Bricolage_Grotesque, Inter, Literata } from "next/font/google";

/** Display face for marketing and account pages. */
export const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap", axes: ["opsz", "wdth"] });
/** Body face for marketing and account pages. */
export const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
/** Book face for the study reader's serif setting; built for long reading on screens. */
export const book = Literata({ subsets: ["latin"], variable: "--font-book", display: "swap", style: ["normal", "italic"], axes: ["opsz"] });
/** Very legible face for the study reader's "Easy read" setting. */
export const easy = Atkinson_Hyperlegible_Next({ subsets: ["latin"], variable: "--font-easy", display: "swap" });
export const fontVars = `${display.variable} ${body.variable} ${book.variable} ${easy.variable}`;
