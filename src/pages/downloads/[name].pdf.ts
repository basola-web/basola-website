import { experimental_AstroContainer as AstroContainer } from "astro/container";
import sharp from "sharp";
import Plant from "../../components/Plant.astro";
import { lab } from "../../lab";
import {brief} from "../../brief21";
import { renderSheet } from "../../sheet";
import type { APIRoute } from "astro";

export const prerender = true;
export function getStaticPaths() {
  return Object.keys(lab).flatMap(lang=>[false,true].map(info=>({
    params: { name: "BASOLA-" + (info?"Info-":"") + lang.toUpperCase() },
    props: { lang, info },
  })));
}
async function graphics() {
  const container = await AstroContainer.create();
  const html = await container.renderToString(Plant, {
    props: { t: { diagram: "BASOLA" } },
  });
  const svg = html
    .slice(html.indexOf("<svg"), html.lastIndexOf("</svg>") + 6)
    .replace("<svg ", '<svg xmlns:xlink="http://www.w3.org/1999/xlink" ')
    .replace(/\shref="#/g, ' xlink:href="#')
    .replace(/ class(?=[ >])/g, "")
    .replace(/class="(shutter|locator)"/g, 'display="none"');
  const plant = await sharp(Buffer.from(svg), { density: 170 })
    .resize(1350)
    .png()
    .toBuffer();
  const logo = await sharp("public/assets/basola_logo.png")
    .resize(560)
    .png()
    .toBuffer();
  return { plant, logo };
}
export const GET: APIRoute = async ({ props, params }) => {
  const bytes = await (props.info?brief:renderSheet)(props.lang, await graphics());
  return new Response(new Uint8Array(bytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="' + params.name + '.pdf"',
    },
  });
};
