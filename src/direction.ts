// One reversible score for the photo layers, the globe, the material and the bay.
export const cuts=[0,.215,.535,.81,1];
export const bay={enter:.446,clear:.575,leave:.765,end:.903};
export const clip=(v:number)=>Math.max(0,Math.min(1,v));
export function ramp(x:number,a:number,b:number){
 const k=clip((x-a)/(b-a));return k*k*(3-2*k);
}
export function shot(story:number){
 const blend=ramp(story,bay.enter,bay.clear)*(1-ramp(story,bay.leave,bay.end));
 return {blend,flight:clip((story-bay.enter)/(bay.end-bay.enter)),
   offshore:ramp(story,.39,bay.enter)*(1-ramp(story,bay.end,.96))};
}
export function travelOf(section:HTMLElement,stage:HTMLElement){
 return Math.max(1,section.offsetHeight-stage.offsetHeight);
}

// Scene exposure is tied to section positions rather than document length.
// This keeps it stable as the journal or a question is expanded.
export const light17={sun:0,heat:0,dusk:0};
export function lightAt(story:number,approach:number,process:number,evening:number){
 light17.sun=ramp(story,.16,.95)*(1-ramp(approach,.78,1));
 light17.heat=ramp(process,.29,.49)*(1-ramp(process,.55,.72));
 light17.dusk=ramp(evening,0,1.3);
 return light17;
}
