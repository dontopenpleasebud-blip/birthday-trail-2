// Each narrow band follows the bend in a hanging sheet of stiff paper.
// Integrate its tangent from the fixed roller down to the springy free edge.
export function paperCurve(feed,t,sections=42){
  const curve=[{x:0,y:0,width:1,shade:0}]
  const settle=Math.max(0,t-2.97)
  const swing=Math.cos(13*settle)*Math.exp(-4.8*settle)
  let y=0
  for(let j=1;j<=sections;j++){
    const u=j/sections
    const angle=.58*Math.exp(-feed*2.08)*Math.sin(Math.PI*u)+
      (.25+.1*Math.sin(t*8))*swing*u*u+.11*u
    y+=feed*Math.cos(angle)/sections
    curve.push({x:.009*u*u*feed*swing,y,width:1+.018*Math.sin(angle)*u,
      shade:.18*Math.exp(-u*feed*33)+.126*Math.abs(Math.sin(angle))})
  }
  return curve
}
export function filmWriter(canvas){
  const ctx=canvas?.getContext?.('2d')
  if(!ctx)return ()=>false
  const paper=document.createElement('canvas')
  const W=paper.width=canvas.width,H=paper.height=canvas.height
  const wet=document.createElement('canvas')
  wet.width=W;wet.height=H
  const emulsion=wet.getContext('2d')
  const g=paper.getContext('2d')
  if(!g||!emulsion)return ()=>false
  let cached,writing
  function coat(image,caption,date){
    const wash=g.createLinearGradient(0,0,W,H)
    for(const [a,b] of [[0,'#fcf4e7'],[.54,'#fffefa'],[1,'#ffeeda']])wash.addColorStop(a,b)
    g.fillStyle=wash;g.fillRect(0,0,W,H)
    const dim=image.naturalWidth,depth=image.naturalHeight
    const crop=Math.min(dim,depth)
    g.drawImage(image,(dim-crop)/2,(depth-crop)*.31,crop,crop,28,28,W-56,W-56)
    g.save();g.translate(W/2,H-66);g.rotate(-.035)
    g.fillStyle='#752847';g.textAlign='center';g.textBaseline='middle'
    g.font='700 62px Corinthia, cursive'
    g.fillText(caption,0,date?-13:0,W-62)
    if(date){
      g.font='32px Delius, cursive';g.fillStyle='#935a44'
      g.fillText(date,0,39,W-50)
    }
    g.restore()
    cached=image;writing=document.fonts?.status
  }
  return (image,caption,date,cam)=>{
    if(!image?.naturalWidth||!image.naturalHeight||!cam.feed)return false
    if(image!==cached||writing!==document.fonts?.status)coat(image,caption,date)
    const {feed,develop,t}=cam
    const curve=paperCurve(feed,t)
    // Coat once before bending so neighbouring bands don't double the tint.
    emulsion.drawImage(paper,0,0)
    if(develop<1){
      emulsion.fillStyle='rgba(173,125,99,'+(1-develop)+')'
      emulsion.fillRect(28,28,W-56,W-56)
      emulsion.fillStyle='rgba(248,217,183,'+(.92*(1-develop)**2)+')'
      emulsion.fillRect(28,28,W-56,W-56)
    }
    const shade=emulsion.createLinearGradient(0,H*(1-feed),0,H)
    for(let j=1;j<curve.length;j++)shade.addColorStop((j-1)/(curve.length-2),'rgba(65,25,12,'+curve[j].shade+')')
    emulsion.fillStyle=shade;emulsion.fillRect(0,0,W,H)
    ctx.clearRect(0,0,W,H)
    for(let j=1;j<curve.length;j++){
      const a=curve[j-1],b=curve[j]
      const sy=H*(1-feed+feed*(j-1)/(curve.length-1)),sh=H*feed/(curve.length-1)
      const dw=(W-10)*a.width,x=(W-dw)/2+a.x*W
      const y=a.y*H,dh=(b.y-a.y)*H+.94
      ctx.drawImage(wet,0,sy,W,sh,x,y,dw,dh)
    }
    return true
  }
}
