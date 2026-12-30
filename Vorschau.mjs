import http from "node:http";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { execFile } from "node:child_process";
const root = fileURLToPath(new URL("./dist/", import.meta.url));
const types = {
  html: "text/html; charset=utf-8",
  pdf: "application/pdf",
  glb: "model/gltf-binary",
  bin: "application/octet-stream",
  css: "text/css",
  js: "text/javascript",
  woff2: "font/woff2",
  svg: "image/svg+xml",
  webm: "video/webm",
  vtt: "text/vtt; charset=utf-8",
  mp4: "video/mp4",
  png: "image/png",
  avif: "image/avif",
  webp: "image/webp",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  xml: "application/xml",
  txt: "text/plain",
};
const redirects=new Map(fs.readFileSync(path.join(root,'_redirects'),'utf8').trim().split(/\r?\n/).map(line=>line.split(' ')));
const app = http.createServer((req, res) => {
  try {
    let url = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    if(redirects.has(url)){res.writeHead(301,{Location:redirects.get(url)});res.end();return}
    let file = path.resolve(root, "." + url);
    if (
      !(file + path.sep).startsWith(root) ||
      !["HEAD", "GET"].includes(req.method)
    )
      throw Error();
    if (fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
    const size = fs.statSync(file).size;
    const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || "");
    let start = range ? +range[1] : 0,
      end = Math.min(range?.[2] ? +range[2] : size - 1, size - 1);
    if (start > end) {
      res.writeHead(416);
      res.end();
      return;
    }
    if (range)
      res.setHeader("Content-Range", "bytes " + start + "-" + end + "/" + size);
    res.writeHead(range ? 206 : 200, {
      "Content-Type":
        types[path.extname(file).slice(1)] || "application/octet-stream",
      "Content-Length": end - start + 1,
      "Accept-Ranges": "bytes",
    });
    if (req.method === "HEAD") return res.end();
    fs.createReadStream(file, { start, end }).pipe(res);
  } catch {
    res.writeHead(404);
    res.end("404");
  }
});
app.listen(Number(process.env.BASOLA_PORT) || 0, "127.0.0.1", () => {
  const url = "http://127.0.0.1:" + app.address().port + "/";
  console.log(url, "   Beenden mit Strg+C");
  if (process.platform === "win32") execFile("explorer.exe", [url], () => {});
});
