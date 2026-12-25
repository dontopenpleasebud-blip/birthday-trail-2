// Nib centre lines in writing order. Each array starts with the pen down.
const lines=[
 [14,78, 1,46,78,5,80,24, 82,34,34,124,25,117, 13,107,84,122,100,82, 108,61,73,60,58,69, 95,64,144,13,85,17, 57,19,35,47,48,48],
 [84,108, 110,97,174,5,154,12, 142,15,114,88,101,114, 111,96,131,67,141,72, 152,78,109,140,156,99],
 [189,80, 187,53,139,90,154,110, 164,123,189,76,192,71, 184,86,162,137,203,99,
   213,88,231,60,220,66, 209,73,216,83,235,73, 231,86,205,137,247,99],
 [281,80, 279,53,231,90,246,110, 256,123,280,76,284,71,
   272,96,248,173,225,154, 211,142,269,118,296,97],
 [330,79, 328,52,280,90,295,110, 305,123,329,76,333,71, 325,86,303,137,344,99,
   354,90,361,72,359,72, 352,83,340,124,362,111, 380,101,397,61,385,69, 374,77,386,95,406,78],
 [410,72, 389,112,384,138,456,85],
 [419,52, 419,52,416,57,416,57],
 [288,133, 338,112,455,140,470,93]
]
export function handwriting(canvas,name='Bhargavi'){
  // The original pen path spells one specific name. Other names use real
  // text in the bundled script face and follow the same scene clock.
  if(name!=='Bhargavi'&&canvas){
    const label=canvas.parentElement.querySelector('span')
    canvas.parentElement.classList.add('custom-name')
    return progress=>{
      const t=Math.min(1,Math.max(0,progress))
      label.style.clipPath=t===1?'none':'inset(-18% '+(100*(1-t))+'% -18% -6%)'
    }
  }
  const ctx=canvas?.getContext('2d')
  if(!ctx)return ()=>{}
  const strokes=[]
  let end=0
  for(const [index,line] of lines.entries()){
    let [x,y]=line,width=.35
    const start=end,pts=[]
    for(let i=2;i<line.length;i+=6){
      const a=x,b=y,[c,d,e,f,g,h]=line.slice(i,i+6)
      for(let j=1;j<=92;j++){
        const t=j/92,q=1-t
        const cubic=(A,B,C,D)=>q*q*q*A+3*q*q*t*B+3*q*t*t*C+t*t*t*D
        const X=cubic(a,c,e,g),Y=cubic(b,d,f,h),dist=Math.hypot(X-x,Y-y)||.00001
        const pressure=Math.max(0,(Y-y)/dist*.9-(X-x)/dist*.28)
        const target=index===6?8:index===7?1.8:1.88+pressure*(index===0?8.4:6.5)
        width+=(target-width)*.24
        end+=dist*(.93+.45*pressure+.17*Math.sin(end*.033))
        pts.push({a:x,b:y,x:X,y:Y,at:end,width})
        x=X;y=Y
      }
    }
    for(const p of pts)if(index!==6)p.width*=Math.min(1,.14+(end-p.at)/13,.18+(p.at-start)/12)
    strokes.push(pts)
    end+=index===5?135:46
  }
  canvas.parentElement.classList.add('inked')
  const scale=canvas.width/480
  ctx.setTransform(scale,0,0,scale,0,0)
  const ink=ctx.createLinearGradient(0,0,32,162)
  ink.addColorStop(0,'#64133b');ink.addColorStop(.53,'#98234b');ink.addColorStop(1,'#cb4563')
  let previous=-1
  return progress=>{
    const stop=Math.min(1,Math.max(0,progress))*end
    if(previous===stop)return
    if(previous>stop){ctx.clearRect(0,0,480,170);previous=-1}
    ctx.strokeStyle=ink;ctx.lineCap='round'
    for(const pts of strokes){
      for(const p of pts){
        if(p.at>stop)break
        if(p.at<=previous)continue
        ctx.lineWidth=p.width;ctx.beginPath();ctx.moveTo(p.a,p.b);ctx.lineTo(p.x,p.y);ctx.stroke()
      }
    }
    previous=stop
  }
}
