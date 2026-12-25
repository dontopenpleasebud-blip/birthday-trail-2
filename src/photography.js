import {ease} from './poses.js'
const {sin,PI,max,min}=Math
export const prepare=2.88,expose=.86,developed=4.09,curtain=5.84
export function optics(t){
  const ramp=(a,b)=>ease((t-a)/(b-a))
  const move=ramp(0,.56)-ramp(1.24,1.92)
  const focus=ramp(.09,.55)-ramp(1.05,1.64)
  const press=ramp(.54,.8)-ramp(.89,1.12)
  // Close to meter, open for the exposure, stop the light and reset.
  const aperture=.59-.58*ramp(.36,.67)+.92*ramp(.68,.86)-.92*ramp(.9,1.08)+.58*ramp(1.18,1.57)
  const flash=ramp(.815,.91)*(1-ramp(.92,1.32))
  const motor=ramp(1.15,1.35)-ramp(2.8,3.03)
  const kick=t<expose?0:sin((t-expose)*52)*Math.exp(-13*(t-expose))
  const shake=kick*1.62+motor*(.34*sin(53*t)+.17*sin(36*t))
  const u=min(1,max(0,(t-1.19)/1.78))
  const feed=u*.7+ease(u)*.3
  const develop=ramp(1.93,4.04)
  return {rest:1-ramp(0,.68),move,focus,press,aperture,flash,shake,feed,develop,
    wheel:move*.84+.19*sin(PI*ramp(0,.48))-.11*sin(PI*ramp(.4,.73))}
}

// All positions are relative to one bear width. The scene clock pauses
// during a crossing, including the time between directing and exposing.
export function photoScore(camera,side,reduced=false){
  const {pose='cheeks',shot=0,step}=camera
  const t=step==='idle'?-1:camera.t
  const prep=camera.prep??prepare
  const cocoa=side<0
  let distance=cocoa?.96:1.08
  const mark=(action,u)=>({action,u:Math.max(0,Math.min(1,u)),distance})
  if(reduced)return mark(step==='ready'?'clap':cocoa?'shoot':pose,.74)
  if(prep<prepare){
    if(cocoa){
      if(prep<1.41)return mark('scoop',ease((prep-.47)/.94))
      if(prep<2.48)return mark('direct',(prep-1.41)/1.07)
      return mark('shoot',ease((prep-2.48)/.4)*.49)
    }
    if(prep<1.12)return mark('listen',prep)
    if(prep<2.24)return mark('tidy',(prep-1.12)/1.12)
    distance+=.15*sin(PI*ease((prep-2.24)/.62))
    return mark('sway',ease((prep-2.24)/.64))
  }
  if(step==='idle'){
    const wait=prep-prepare
    return mark(cocoa?'shoot':pose,.49+.14*sin(wait*(cocoa?1.89:2.21)))
  }
  const approach=ease((t-2.03)/1.12)
  const together=ease((t-1.31)/.85)
  const end=ease((t-4.1)/.83)
  // Cocoa shifts towards the centre, leaving Mochi the long run.
  distance=cocoa?.96-.46*together+.048*end:1.08-.835*approach+.215*end
  if(t<1.43){
    if(cocoa)return mark('shoot',(.49+.51*ease(t/.62))*(1-ease((t-1)/.43)))
    return mark(pose,.16+.71*ease(t/.71))
  }
  if(t<4.06){
    if(cocoa)return mark('study',ease((t-1.43)/.74))
    if(t<2.03)return mark('watch',(t-1.43)/.83)
    if(t<3.15)return mark('walk',(approach*2.75)%1)
    return mark('lookPrint',ease((t-3.15)/.52))
  }
  const beat=t-4.06-(cocoa?.15:0)
  if(beat<.58)return mark('jump',beat/.58)
  if(t<curtain)return mark(cocoa||shot%2===0?'clap':'star',((beat-.58)*2.2)%1)
  return mark(cocoa?'proud':'rosy',.48+.085*sin(t*1.9))
}
export function smallPrint(camera,m,c){
  const t=camera.t
  const scale=ease((t-1.48)/.6)*(1-ease((t-3.82)/.28))
  const share=ease((t-2.78)/.64)
  return {x:c.x-.253*c.width+share*((m.x+c.x)*.5-c.x+.253*c.width),
    y:c.y+(.166-.015*share)*c.width,width:c.width*.238*scale,angle:-.22+.36*share}
}
