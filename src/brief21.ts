import {donationUrl} from './donation';
import {PDFDocument,StandardFonts,rgb,PDFName,PDFString} from 'pdf-lib';
import de from './i18n/de.json';
import en from './i18n/en.json';
import es from './i18n/es.json';
import fr from './i18n/fr.json';

export async function brief(lang:'de'|'en'|'es'|'fr',images:{plant:Uint8Array,logo:Uint8Array}){
 const t={de,en,es,fr}[lang],f=t.fund21;
 const doc=await PDFDocument.create();
 doc.setTitle('BASOLA | '+f.pdf);doc.setLanguage(lang);doc.setAuthor('BASOLA');
 const p=doc.addPage([595,842]),sans=await doc.embedFont(StandardFonts.Helvetica),bold=await doc.embedFont(StandardFonts.HelveticaBold),display=await doc.embedFont(StandardFonts.TimesRomanItalic);
 const ink=rgb(.055,.21,.205),rust=rgb(.55,.24,.08),paper=rgb(.985,.974,.931),gold=rgb(1,.84,.53);
 p.drawRectangle({x:0,y:0,width:595,height:842,color:paper});
 const logo=await doc.embedPng(images.logo),plant=await doc.embedPng(images.plant);
 p.drawImage(logo,{x:40,y:784,width:98,height:98*logo.height/logo.width});
 function draw(text:string,x:number,y:number,width:number,size=12,font=sans,color=ink){
  const words=text.replace(/[\u202f\u00a0]/g,' ').split(' ');let line='';
  for(const w of words){
   if(font.widthOfTextAtSize(line+' '+w,size)>width && line){
    p.drawText(line,{x,y,size,font,color});y-=size*1.35;line='';
   }line+=(line?' ':'')+w;
  }p.drawText(line,{x,y,size,font,color});return y;
 }
 draw('Enactus Karlsruhe e.V.    /    '+t.v5.status,295,790,265,10,bold,rust);
 draw(f.title,40,731,522,Math.min(34,520/display.widthOfTextAtSize(f.title,1)),display);
 draw(t.intro,40,696,516,14);
 p.drawImage(plant,{x:40,y:481,width:300,height:300*plant.height/plant.width});
 draw(t.diagram,40,470,310,10,sans,rust);
 draw(f.progress,355,623,202,15,bold,rust);
 if(draw(t.brief,355,597,202,11.5)<464)throw Error('brief length');
 p.drawRectangle({x:0,y:354,width:595,height:90,color:ink});
 [32,209,397].forEach((x,i)=>{
  draw(f.awards[i],x,404,166,19,display,gold);draw(f.labels[i],x,380,163,10,bold,paper)
 });
 const budget=t.budget;
 draw(budget[1]+' · '+budget[0],40,329,218,11.5,bold,ink);
 draw(budget[3]+' · '+budget[2],262,329,302,11.5,bold,ink);
 draw(budget[4],40,312,515,10,sans,rust);
 draw(f.heading,40,277,519,22,display);
 let y=253;
 for(let i=1;i<=3;i++){
  draw(f.tabs[i],40,y,104,11.5,bold,rust);
  y=draw(f.texts[i],150,y,402,11)-26;
 }
 if(y<90)throw Error('brief overflow');
 p.drawLine({start:{x:40,y:103},end:{x:552,y:103},color:rust,thickness:.7});
 draw(t.requestLink,40,72,285,12,bold);
 draw(t.donate,337,72,217,12,bold,rust);
 const mail='basola@karlsruhe.enactus.team';
 draw(mail,40,48,310,12,sans,rust);draw('basola.de',435,48,105,12,bold,rust);
 const links=[[40,277,'mailto:'+mail],[431,541,'https://basola.de/'+(lang==='de'?'':lang+'/')+'?topic=funding#contact']] as const;
 p.node.set(PDFName.of('Annots'),doc.context.obj([...links,[333,555,donationUrl] as const].map(([x,r,url])=>doc.context.register(doc.context.obj({Type:'Annot',Subtype:'Link',Rect:url===donationUrl?[x,67,r,88]:[x,40,r,62],Border:[0,0,0],A:{S:'URI',URI:PDFString.of(url)}})))));
 return doc.save();
}
