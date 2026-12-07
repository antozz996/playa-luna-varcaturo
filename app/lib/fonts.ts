// Site fonts, self-hosted by next/font (no request to Google from the visitor's browser).
import { Fraunces, Manrope } from "next/font/google";

/** Display serif with a true italic: headings and editorial text. */
export const serif = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-fraunces",
  display: "swap",
});

/** Humanist sans: body text, labels, buttons. */
export const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const fontClasses = `${serif.variable} ${sans.variable}`;
