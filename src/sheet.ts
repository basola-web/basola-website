import {
  PDFDocument,
  StandardFonts,
  rgb,
  type PDFPage,
  type PDFFont,
} from "pdf-lib";
import { lab } from "./lab";
import { version } from "../package.json";
import de from "./i18n/de.json";
import en from "./i18n/en.json";
import es from "./i18n/es.json";

export async function renderSheet(
  lang: keyof typeof lab,
  images: { logo: Uint8Array; plant: Uint8Array },
) {
  const l = lab[lang],
    title = { de, en, es }[lang].buttons[2];
  const pdf = await PDFDocument.create();
  pdf.setTitle("BASOLA | " + title);
  pdf.setAuthor("BASOLA");
  pdf.setLanguage(lang);
  const logo = await pdf.embedPng(images.logo),
    plant = await pdf.embedPng(images.plant);
  const normal = await pdf.embedFont(StandardFonts.Helvetica),
    bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const display = await pdf.embedFont(StandardFonts.TimesRomanItalic);
  const ink = rgb(0.06, 0.21, 0.2),
    rust = rgb(0.58, 0.25, 0.1),
    line = rgb(0.77, 0.82, 0.8),
    paper = rgb(0.98, 0.97, 0.93),
    white = rgb(1, 1, 1);
  const W = 595.28,
    H = 841.89,
    L = 39,
    R = W - L;
  const date = new Intl.DateTimeFormat(lang, {
    timeZone: "Europe/Berlin",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
  let p: PDFPage,
    y = 0;
  function text(
    s: string,
    x: number,
    top: number,
    size = 10,
    font = normal,
    color = ink,
  ) {
    p.drawText(s, { x, y: H - top - size * 0.82, size, font, color });
  }
  function rect(
    x: number,
    top: number,
    width: number,
    height: number,
    color = line,
  ) {
    p.drawRectangle({ x, y: H - top - height, width, height, color });
  }
  function wrap(s: string, width: number, size = 10, font: PDFFont = normal) {
    const out: string[] = [];
    for (const word of s.trim().split(/\s+/)) {
      const last = out.at(-1),
        candidate = last ? last + " " + word : word;
      if (font.widthOfTextAtSize(word, size) > width)
        throw Error("Oversized word in " + lang + " sheet: " + word);
      if (!last || font.widthOfTextAtSize(candidate, size) > width)
        out.push(word);
      else out[out.length - 1] = candidate;
    }
    return out;
  }
  function lines(
    list: string[],
    x: number,
    top: number,
    size = 10,
    font = normal,
    step = 14,
    color = ink,
  ) {
    list.forEach((s, i) => text(s, x, top + i * step, size, font, color));
  }
  function page() {
    p = pdf.addPage([W, H]);
    p.drawImage(logo, {
      x: L,
      y: H - 51,
      width: 92,
      height: (92 * logo.height) / logo.width,
    });
    const meta =
      lang.toUpperCase() +
      "   /   V" +
      version +
      "   /   " +
      l.updated +
      " " +
      date;
    text(meta, R - bold.widthOfTextAtSize(meta, 9), 35, 9, bold, rust);
    rect(L, 65, R - L, 0.7);
    y = 86;
  }
  function ensure(n: number) {
    if (n > 695) throw Error("Please split the long paragraph in " + lang);
    if (y + n > 784) page();
  }
  function heading(s: string) {
    const list = wrap(s, R - L, 19, bold);
    ensure(85 + list.length * 22);
    lines(list, L, y, 19, bold, 22);
    y += list.length * 22 + 12;
  }
  page();
  text(l.tag.toUpperCase(), L, y, 9, bold, rust);
  text(title, L, y + 19, 27, bold);
  const lead = wrap(l.lead, 236, 11);
  lines(lead, L, y + 63, 11, normal, 15);
  p.drawImage(plant, { x: 292, y: H - y - 138, width: 269, height: 135 });
  y += Math.max(150, lead.length * 15 + 74);
  lines(wrap(l.status, R - L, 10, display), L, y, 10, display, 13, rust);
  y += 32;
  heading(l.profile);
  for (const [key, val] of l.specs) {
    const a = wrap(key, 132, 10, bold),
      b = wrap(val, 358);
    const n = Math.max(a.length, b.length) * 14 + 13;
    ensure(n);
    rect(L, y, R - L, 0.6);
    lines(a, L + 4, y + 7, 10, bold);
    lines(b, L + 150, y + 7);
    y += n;
  }
  rect(L, y, R - L, 0.6);
  y += 26;
  heading(l.goal);
  const widths = [109, 180, 185],
    xs = [L + 8, L + 134, L + 330];
  function tableHead() {
    const cells = l.cols.map((s, i) => wrap(s, widths[i], 9, bold));
    const n = Math.max(...cells.map((a) => a.length)) * 12 + 14;
    rect(L, y, R - L, n, ink);
    cells.forEach((a, i) => lines(a, xs[i], y + 7, 9, bold, 12, white));
    y += n;
  }
  tableHead();
  l.rows.forEach((row, index) => {
    const cells = row.map((s, i) => wrap(s, widths[i], 10, i ? normal : bold));
    const n = Math.max(...cells.map((a) => a.length)) * 14 + 20;
    if (y + n > 784) {
      page();
      tableHead();
    }
    if (index % 2 === 0) rect(L, y, R - L, n, paper);
    cells.forEach((a, i) =>
      lines(a, xs[i], y + 10, 10, i ? normal : bold, 14, i ? ink : rust),
    );
    y += n;
  });
  page();
  heading(l.method);
  l.sections.forEach(([key, copy], i) => {
    const a = wrap(key, R - L - 36, 13, bold),
      b = wrap(copy, R - L - 36, 10.5);
    const n = a.length * 16 + b.length * 15 + 33;
    ensure(n);
    rect(L, y, R - L, 0.6);
    text("0" + (i + 1), L, y + 12, 11, bold, rust);
    lines(a, L + 36, y + 11, 13, bold, 16);
    lines(b, L + 36, y + 18 + a.length * 16, 10.5, normal, 15);
    y += n;
  });
  const ask = wrap(l.ask, R - L - 40, 10.5),
    invite = wrap(l.invite, R - L - 40, 16, bold);
  const n = invite.length * 20 + ask.length * 15 + 42;
  ensure(n + 12);
  y += 12;
  rect(L, y, R - L, n, ink);
  lines(invite, L + 20, y + 16, 16, bold, 20, rgb(1, 0.8, 0.38));
  lines(ask, L + 20, y + 24 + invite.length * 20, 10.5, normal, 15, white);
  pdf.getPages().forEach((current, i) => {
    p = current;
    rect(L, 799, R - L, 0.6);
    text(
      "basola.de/" +
        (lang === "de" ? "" : lang + "/") +
        "lab/    ·    basola@karlsruhe.enactus.team",
      L,
      810,
      9,
      bold,
    );
    text(i + 1 + " / " + pdf.getPageCount(), R - 22, 810, 9, bold, rust);
  });
  return pdf.save();
}
