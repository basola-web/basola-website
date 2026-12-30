import { readFileSync as read, readdirSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
const files = readdirSync("dist", { recursive: true }).filter((x) =>
  x.endsWith("index.html"),
);
const pages = new Map(
  files.map((f) => [
    "/" + f.replaceAll("\\", "/").slice(0, -10),
    read("dist/" + f, "utf8"),
  ]),
);
assert.equal(pages.size,20);
for(const line of read('dist/_redirects','utf8').trim().split(/\r?\n/)){
 const [from,to]=line.split(' '),[target,id]=to.split('#');
 assert(pages.get(target)?.includes('id="'+id+'"'),from);
}
let count = 0;
for (const [path, html] of pages) {
  assert(html.includes("<title>BASOLA</title>"));
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, path);
  for (const [, url] of html.matchAll(/<a\s[^>]*?href="([^"]+)"/g)) {
    if (!/^[#/]/.test(url)) continue;
    const { pathname, hash } = new URL(url, "https://basola.de" + path);
    if (/\.(pdf|glb)$/.test(pathname)) {
      assert(existsSync("dist" + pathname), pathname);
      count++;
      continue;
    }
    const target = pages.get(pathname);
    assert(target, path + " -> " + url);
    if (hash)
      assert(
        target.includes('id="' + hash.slice(1) + '"'),
        path + " -> " + url,
      );
    count++;
  }
  for (const [, url] of html.matchAll(
    /<(?:img|script|source|video)\b[^>]*?src="(\/[^"]+)"/g,
  ))
    assert(existsSync("dist" + decodeURI(url)), url);
}
console.log(pages.size + " pages, " + count + " internal links OK");
const map = read("dist/sitemap.xml", "utf8");
for (const path of pages.keys())
  assert(map.includes("https://basola.de" + path + "</loc>"), path);

for (const code of ["DE", "EN", "ES","FR"]) {
  const file = "/downloads/BASOLA-" + code + ".pdf";
  const base = code === "DE" ? "/" : "/" + code.toLowerCase() + "/";
  assert(
    pages.get(base + "lab/").includes('href="' + file + '" download'),
    code + " download missing",
  );
  const data = read("dist" + file);
  assert(
    data.subarray(0, 5).toString() === "%PDF-" &&
      data.subarray(-32).includes("%%EOF"),
    file,
  );
  assert(!pages.get(base).includes("seaNote"));
}
console.log("4 localized PDF downloads OK");

const model = read("dist/models/BASOLA-Anlage.glb");
assert.equal(model.toString("utf8",0,4),"glTF");
assert.equal(model.readUInt32LE(8),model.length);
const gltf=JSON.parse(model.toString("utf8",20,20+model.readUInt32LE(12)));
assert.equal(gltf.animations[0].name,"BASOLA");
for(const name of ["SolarRoof","Shutter","STEP_Condenser","STEP_Shredder","Fan","01_Conveyor","02_Shredder","03_Reactor","04_Condenser","05_Receiver"]){
 assert(gltf.nodes.some(n=>n.name===name),name);
}
console.log("Animated GLB and five stations OK");

const cad=read('dist/models/parts.bin');
let offset=0,triangles=0,sets=0;
while(offset<cad.length){
 assert.equal(cad.readUInt32LE(offset),sets++);
 const vertices=cad.readUInt32LE(offset+4),faces=cad.readUInt32LE(offset+8);
 offset+=12+vertices*6;
 for(let j=0;j<faces*3;j++,offset+=2)assert(cad.readUInt16LE(offset)<vertices);
 triangles+=faces;
}
assert.equal(offset,cad.length);assert.equal(sets,13);assert(triangles<50000);
console.log(sets,'CAD groups,',triangles,'triangles OK');

const solid=read('dist/models/solid.bin');
offset=0;triangles=0;sets=0;
while(offset<solid.length){
 const vertices=solid.readUInt32LE(offset),faces=solid.readUInt32LE(offset+4);
 assert(vertices>0&&faces>0);
 offset+=8+vertices*6;
 for(let j=0;j<faces*3;j++,offset+=2)assert(solid.readUInt16LE(offset)<vertices);
 triangles+=faces;sets++;
}
assert.equal(offset,solid.length);assert.equal(sets,17);assert(triangles<26500);
for(const name of ['SW_Container','SW_Vessel','SW_Drive','SW_Cover','SW_Fittings','SW_DoorNear','SW_DoorFar','SW_Flanges','SW_TieRods','SW_SightGlass','SW_Port','SW_Seal','Condensate']){
 assert(gltf.nodes.some(n=>n.name===name),name);
}
for(const name of ['DoorNear','DoorFar']){
 assert(gltf.animations[0].channels.some(c=>c.target.path==='rotation'&&gltf.nodes[c.target.node].name===name),name);
}
console.log(sets,'SolidWorks groups,',triangles,'triangles and animated doors OK');

for(const [path,html] of pages){
 assert(!html.includes('class="wayfinder"'),path+' duplicate reading indicator');
 if(/^\/(?:en\/|es\/|fr\/)?$/.test(path))assert(!html.includes('id="readbar"'),path);
}
assert(solid.length<350000);
for(const [file,n] of [['Anschluss',1],['Kondensator-Verbindung',15],['Produktauslass',4]]){
 const raw=read('CAD/Referenzen/'+file+'.glb');
 assert.equal(raw.readUInt32LE(8),raw.length);
 const g=JSON.parse(raw.toString('utf8',20,20+raw.readUInt32LE(12)));
 assert.equal(g.nodes.length,n);
 const start=28+raw.readUInt32LE(12);
 for(const mesh of g.meshes){
  const primitive=mesh.primitives[0];
  const pos=g.accessors[primitive.attributes.POSITION],idx=g.accessors[primitive.indices];
  assert.equal(idx.componentType,5125);
  assert.equal(idx.count%3,0);
  let byte=start+g.bufferViews[idx.bufferView].byteOffset;
  for(let i=0;i<idx.count;i++,byte+=4)assert(raw.readUInt32LE(byte)<pos.count);
 }
}
assert(!existsSync('dist/CAD'));
assert(gltf.animations[0].channels.some(c=>c.target.path==='scale'&&gltf.nodes[c.target.node].name==='Condensate'));
console.log('Reference geometry, liquid animation and single home progress indicator OK');
for (const base of ['/', '/en/', '/es/', '/fr/']) {
 const page = pages.get(base);
 const ordered = ['id="warum"', 'class="coastScene"', 'id="idee"', 'class="dropScene"',  'id="fortschritt"', 'id="news"', 'id="partner"', 'id="team"', 'id="mitmachen"', 'id="contact"'];
 let last=-1;
 for(const marker of ordered){
  const pos=page.indexOf(marker);
  assert(pos>last,base+marker);
  last=pos;
 }
 assert(page.includes('id="bead20"') && page.includes('id="tap20"'));
 assert(!page.includes('class="horizons"') && !page.includes('class="crossing16"'));
 assert(page.includes('class="pledge20"') && page.includes('class="planet"'));
 assert.equal((page.match(/class="frame /g)||[]).length,1);
 assert(!page.includes("<blockquote") && page.includes("class=\"frame statement\""));
 assert(!page.includes('name="nextsteps"')&&!page.includes('class="story"'));
 assert.equal((pages.get(base+'news/').match(/name="nextsteps"/g)||[]).length,3);
 assert.equal((pages.get(base+'news/').match(/class="entry17"/g)||[]).length,4);
 assert(!page.includes('class="resultLink"'));
}
console.log("Reading order, coast, milestones and complete archives OK");
for(const code of ['DE','EN','ES','FR']){
 const locale=code.toLowerCase(),html=pages.get(code==='DE'?'/':'/'+locale+'/');
 const info='/downloads/BASOLA-Info-'+code+'.pdf';
 assert(html.includes('href="'+info+'" download'));
 const bytes=read('dist'+info);
 assert(bytes.subarray(0,5).toString()==='%PDF-'&&bytes.subarray(-32).includes('%%EOF'));
 assert(html.includes('id="watch21"')&&html.includes('id="foerdern"'));
 assert.equal((html.match(/data-part21=/g)||[]).length,4);
 assert.equal((read('dist/support/'+locale+'.vtt','utf8').match(/-->/g)||[]).length,6);
}
console.log("4 project briefs, 4 caption tracks and funding panels OK");
for(const code of ['de','en','es','fr']){
 const t=JSON.parse(read('src/i18n/'+code+'.json','utf8'));
 const page=pages.get(code==='de'?'/':'/'+code+'/');
 assert.deepEqual(t.budget[0].replace(/\D/g,''),'34000');
 assert.deepEqual(t.budget[2].replace(/\D/g,''),'100000200000');
 for(const line of t.budget)assert(page.includes(line));
}
console.log('Budget and EWS notes in four languages OK');
