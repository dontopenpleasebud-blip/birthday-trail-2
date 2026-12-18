// Four pearl latex balloons. All movements, including ribbon drag and the
// individual pieces of the burst, are animation tracks inside each GLB.
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

const {PI,sin,cos}=Math,tau=2*PI
const colors=[
 ['balloon',0xff618c,0xcb1b54,0xffa6ba],
 ['lilac',0xb181f5,0x7553bb,0xdbb6ff],
 ['honey',0xffbe3a,0xea6832,0xffdf94],
 ['mint',0x40d3c2,0x198f9d,0x9deee2]
]
const vector=(id,times,values)=>new T.VectorKeyframeTrack(id,times,values.flat())
const turn=(id,times,values)=>new T.QuaternionKeyframeTrack(id+'.quaternion',times,
 values.flatMap(v=>new T.Quaternion().setFromEuler(new T.Euler(...v)).toArray()))
const scale=(id,times,values)=>vector(id+'.scale',times,values.map(k=>Array.isArray(k)?k:[k,k,k]))
const radius=y=>.88+.135*y-.08*y*y
function skin(g){
 const a=g.attributes.position
 for(let i=0;i<a.count;i++){
   let y=a.getY(i), w=radius(y)
   a.setXYZ(i,a.getX(i)*w,1.07*y,a.getZ(i)*w)
 }
 g.computeVertexNormals()
 return g
}
// A strip of gold curling ribbon with different amounts of twist at each end.
function streamer(s){
 const pts=[],index=[]
 for(let i=0;i<=57;i++){
   const u=i/57, a=u*11+s*.31
   const w=.034-.013*u
   for(let d of [-1,1])pts.push(.128*sin(a)*u+w*d*cos(a),-u*.93,.095*u*cos(a)+w*d*sin(a))
   let j=i*2
   if(i<57)index.push(j,j+1,j+2,j+1,j+3,j+2)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setIndex(index);g.computeVertexNormals()
 return g
}
export async function makeBalloons({save,group,mat,mesh,line,ribbon,vec,gold,pearl,berry,edge,rose}){
 for(let i=0;i<4;i++){
   const [name,col,deep,pale]=colors[i], side=i%2?1:-1
   const latex=mat(col,.18,.18,'Pearlescent'),ripped=latex.clone()
   ripped.side=T.DoubleSide
   const foil=mat(0xffc36e,.68,.23,'Gilt')
   foil.side=T.DoubleSide
   const balloon=group(null,'Balloon'),flight=group(balloon,'Flight'),drift=group(flight,'Drift')
   const inflated=group(drift,'Inflated')
   mesh(inflated,skin(new T.SphereGeometry(1,42,32)),latex,0,0,0,'Shell')
   // Small gilded stars hug the skin. One geometry for the entire pattern.
   const sparkle=new T.Shape()
   for(let j=0;j<8;j++){
     const a=j*PI/4,r=j%2?.28:1
     const v=[r*cos(a)*.74,r*sin(a)]
     j?sparkle.lineTo(...v):sparkle.moveTo(...v)
   }
   sparkle.closePath()
   const stamps=[]
   for(const [lon,y,r] of [[-.98,-.18,.034],[-.78,-.35,.07],[-.43,-.57,.027],[-.18,-.65,.039],[.24,-.66,.068],[.77,-.50,.03],[.89,-.25,.049],[1.12,-.08,.029],[.61,.57,.064],[.85,.38,.031]]){
     const phi=lon*side, rad=radius(y)*Math.sqrt(1-y*y)+.008
     const piece=new T.ShapeGeometry(sparkle)
     piece.scale(r,r,r);piece.rotateX(-y*.89);piece.rotateY(phi)
     piece.translate(rad*sin(phi),1.07*y,rad*cos(phi))
     stamps.push(piece)
   }
   mesh(inflated,mergeGeometries(stamps),foil,0,0,0,'Stardust')
   const tie=group(drift,'Tie')
   tie.position.y=-1.052
   mesh(tie,new T.CylinderGeometry(.047,.094,.155,18),latex,0,-.05,0,'Knot')
   let bow=ribbon(tie)
   bow.scale.setScalar(.39);bow.position.set(0,-.03,.095);bow.rotation.z=side*.147
   const satin=mat(deep,.14,.28,'Silk'),trim=mat(pale,.12,.23,'Trim')
   bow.traverse(o=>{if(o.material===berry)o.material=satin
     else if(o.material===edge||o.material===rose)o.material=trim})
   const trail=group(tie,'Trail'),tip=group(trail,'Tip')
   const dx=.041*side
   line(trail,[vec(0,0,0),vec(-dx,-.23,.01),vec(dx*1.45,-.53,.042),vec(dx,-.805,.028)],.012,gold,false,26,5)
   tip.position.set(dx,-.804,.028)
   line(tip,[vec(0,0,0),vec(-dx*2.3,-.29,-.022),vec(dx,-.52,.037),vec(-dx*.48,-.79,0)],.011,gold,false,26,5)
   mesh(trail,streamer(i),foil,.013,-.035,.012,'Curl')
   const rt=[0,.29,.6,.92,1.14,1.4,1.64,1.88,2.12,2.42,2.78]
   const progress=[-11,-8.6,-5.15,-2.52,-1.12,-.27,.075,.114,.042,-.026,0]
   const arc=[-.8,-.66,-.31,.238,.34,.24,.084,-.041,-.058,-.025,0]
   const rise=new T.AnimationClip('Rise',-1,[
     vector('Flight.position',rt,rt.map((t,j)=>[side*arc[j]*(1-.09*i),progress[j],-1.3*(1-j/10)**2])),
     turn('Flight',rt,[.2,.32,.226,.03,-.15,-.195,-.11,-.01,.042,.03,0].map((a,j)=>[a*.23,side*a*1.4,side*a])),
     scale('Flight',rt,[.48,.56,.73,.88,.96,.997,1.015,1.006,1,1,1])
   ])
   const period=[5.7,6.45,5.1,6.1][i]
   const ft=Array.from({length:41},(_,j)=>j*period/40)
   const frames=fn=>ft.map(t=>fn(t/period*tau+i*1.6))
   const hover=new T.AnimationClip('Float',-1,[
     vector('Drift.position',ft,frames(a=>[.089*sin(a),.119*cos(2*a+.43)+.055*sin(a),.192*cos(a)])),
     turn('Drift',ft,frames(a=>[.057*sin(a*2),.185*cos(a),.091*sin(a+.3)])),
     turn('Trail',ft,frames(a=>[.125*sin(a),.26*cos(a),-.171*sin(a-.9)+.073*cos(a*2)])),
     turn('Tip',ft,frames(a=>[.12*cos(a+.53),.31*cos(a),-.223*sin(a-1.47)+.091*cos(a*2-.35)]))
   ])
   const pt=[0,.07,.117,.138,.24,.47,.72,.91]
   const burst=[
     scale('Inflated',pt,[1,[1.072,.902,1.028],[.96,1.06,.95],.0001,.0001,.0001,.0001,.0001]),
     vector('Tie.position',pt,[[0,-1.052,0],[0,-.949,0],[0,-1.11,0],[0,-1.06,0],[.13*side,-.88,.15],[.23*side,-1.21,.23],[.49*side,-2.15,.18],[.8*side,-3.5,.09]]),
     scale('Tie',pt,[1,1,1,1,.88,.68,.32,.0001]),
     turn('Tie',pt,[0,.09,0,.09,.41,1.42,2.6,3.86].map(a=>[a*.4,0,side*a]))
   ]
   // Cut the actual skin into meridian panels, change each pivot to its
   // own equator, then recoil, fold and tumble the strips under gravity.
   for(let j=0;j<10;j++){
     const id='Shred'+j,angle=(j+.5)*tau/10
     const x=-cos(angle)*.82,z=sin(angle)*.82
     const g=skin(new T.SphereGeometry(1,5,13,j*tau/10,tau/10)).translate(-x,0,-z)
     const panel=mesh(drift,g,ripped,x,0,z,id)
     panel.scale.setScalar(.0001)
     const a=j*2.4+i*.8,v=sin(a)*1.67,h=cos(a)*.92+x*.87
     const times=[0,.115,.131,.173,.232,.331,.46,.625,.79]
     burst.push(scale(id,times,[.0001,.0001,.99,[.79,.67,.81],[.51,.24,.57],[.29,.114,.33],[.15,.061,.24],[.075,.045,.15],.0001]),
       vector(id+'.position',times,times.map(t=>{
         const k=Math.max(0,t-.131),u=1-Math.exp(-k*6)
         return [x+u*h,v*u-5.9*k*k,z*(1+u)]
       })),
       turn(id,times,times.map(t=>{
         const k=Math.max(0,t-.131)
         return [k*(8+2*sin(a)),k*5*cos(a),k*(j%2?11:-12)]
       })))
   }
   await save(balloon,name,[rise,hover,new T.AnimationClip('Pop',-1,burst)])
 }
}
