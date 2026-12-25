// Hand-built enamel jewelry, silk ribbon, star, balloon and stationery geometry.
import * as T from 'three'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {mergeGeometries,mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js'
import {writeFile} from 'node:fs/promises'
globalThis.FileReader = class {
 async readAsArrayBuffer(blob){this.result=await blob.arrayBuffer();this.onloadend?.()}
}
// Batch static siblings of matching finish. Retain articulated groups and
// animation targets. Reflected bow parts need their winding restored.
function batch(group){
 const batches=new Map()
 for(const m of group.children){
   if(!m.isMesh||m.children.length)continue
   if(!batches.has(m.material))batches.set(m.material,[])
   batches.get(m.material).push(m)
 }
 for(const [material,parts] of batches){
   if(parts.length<2)continue
   const geos=parts.map(m=>{
     m.updateMatrix()
     const g=m.geometry.clone().applyMatrix4(m.matrix)
     if(m.matrix.determinant()<0){
       const ix=g.index.array
       for(let i=0;i<ix.length;i+=3){
         const t=ix[i];ix[i]=ix[i+2];ix[i+2]=t
       }
     }
     return g
   })
   const merged=mergeGeometries(geos)
   if(!merged)throw Error('Could not batch '+group.name)
   for(const m of parts)group.remove(m)
   group.add(new T.Mesh(merged,material))
 }
}
const save=async(object,name,animations=[])=>{
 if(process.argv.includes('--wings-only')&&name!=='butterfly')return
 object.traverse(x=>{
   if(!x.geometry)return
   const g=x.geometry
   g.deleteAttribute('uv')
   if(!g.index)x.geometry=mergeVertices(g)
 })
 object.traverse(o=>{
   if(name==='butterfly'&&o.name!=='Butterfly')return
   if(['Case','West','East','Key','Bow','Shackle','Left','Right','Butterfly','Seal','Envelope'].includes(o.name))batch(o)
 })
 const data=await new GLTFExporter().parseAsync(object,{binary:true,animations})
 await writeFile('site/models/'+name+'.glb',Buffer.from(data))
}
const {PI,sin,cos}=Math, tau=PI*2
const vec=(...a)=>new T.Vector3(...a)
const mat=(color,metalness=0,roughness=.34,name='')=>new T.MeshStandardMaterial({color,metalness,roughness,name})
const gold=mat(0xffc56b,.88,.18,'Champagne'),pearl=mat(0xfff1da,.14,.23,'Pearl'),pink=mat(0xfc6c96,.2,.19,'Enamel'),edge=mat(0xd53e6c,.28,.21),berry=mat(0xe93462,.12,.27,'Silk'),rose=mat(0xff86a5,.19,.21,'Lacquer')
const group=(p,name)=>{let o=new T.Group;o.name=name;p?.add(o);return o}
const mesh=(p,geo,m,x=0,y=0,z=0,name='')=>{let o=new T.Mesh(geo,m);o.name=name;o.position.set(x,y,z);p?.add(o);return o}
const oval=(p,m,x,y,z,a,b=a,c=a)=>{let o=mesh(p,new T.SphereGeometry(1,a<.09?10:18,a<.09?7:11),m,x,y,z);o.scale.set(a,b,c);return o}
const line=(p,pts,r,m,closed=false,n=22,k=8)=>mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts,closed),n,r,k,closed),m)
const shape=new T.Shape()
shape.moveTo(0,.545)
shape.bezierCurveTo(-.42,1.12,-1.03,.83,-1.03,.268)
shape.bezierCurveTo(-1.03,-.18,-.55,-.53,-.12,-.886)
shape.quadraticCurveTo(0,-.997,.12,-.886)
shape.bezierCurveTo(.55,-.53,1.03,-.18,1.03,.268)
shape.bezierCurveTo(1.03,.83,.42,1.12,0,.545)
const rim=shape.getSpacedPoints(96).slice(0,-1)
const border=(p,m,s,z,rad)=>line(p,rim.map(a=>vec(a.x*s,a.y*s,z)),rad,m,true,106,8)
// Lofted profile from the inside back to the front of a pendant.
function puff(pts,depth=.5,rows=38,bevel=.45) {
 let pos=[],idx=[],n=pts.length
 for(let j=0;j<=rows;j++){
   let t=PI*(j/rows-.5),s=Math.max(.0001,cos(t)),z=depth*Math.sign(t)*Math.abs(sin(t))**bevel
   for(let i=0;i<n;i++){
     let {x,y}=pts[i]
     pos.push(x*s,y*s,z)
     const a=j*n+i,b=j*n+(i+1)%n
     if(j<rows)idx.push(a,b,a+n,b,b+n,a+n)
   }
 }
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return g
}
function plaque(p,m,path,depth,z,bevel,name){
 let g=new T.ExtrudeGeometry(path,{depth,bevelSize:bevel,bevelThickness:bevel,bevelSegments:3,curveSegments:8})
 return mesh(p,mergeVertices(g),m,0,0,z,name)
}
function ribbon(p){
 let bow=group(p,'Bow')
 for(let side of [-1,1]){
   let loop=new T.Shape()
   loop.moveTo(0,.035);loop.bezierCurveTo(.22,.22,.44,.29,.444,.132)
   loop.bezierCurveTo(.47,-.1,.46,-.23,.25,-.146);loop.lineTo(0,-.04)
   let o=plaque(bow,berry,loop,.065,-.025,.049,'Loop')
   o.scale.x=side;o.rotation.y=side*-.12
   let tail=new T.Shape();tail.moveTo(.006,-.04)
   tail.bezierCurveTo(.12,-.33,.29,-.39,.32,-.54);tail.lineTo(.37,-.408);tail.lineTo(.501,-.401)
   tail.bezierCurveTo(.36,-.184,.23,-.21,.095,-.016)
   o=plaque(bow,berry,tail,.025,-.071,.016,'Tail');o.scale.x=side;o.rotation.z=side===1?.28:-.05
   line(bow,[vec(.06*side,.03,.083),vec(.22*side,.108,.115),vec(.34*side,.099,.122)],.012,edge)
   line(bow,[vec(.08*side,-.02,.08),vec(.21*side,-.032,.111),vec(.28*side,-.049,.114)],.012,rose)
 }
 oval(bow,berry,0,0,.09,.126,.154,.117)
 oval(bow,gold,0,0,.186,.086,.086,.041)
 oval(bow,pearl,0,0,.207,.069,.069,.056)
 return bow
}
let lock=group(null,'Locket'),base=group(lock,'Case')
mesh(base,puff(rim,.412,22,.43),pink)
border(base,gold,1.0,0,.049)
border(base,gold,.881,.315,.032)
border(base,edge,.84,.319,.012)
mesh(base,puff(rim,.162,14,.68),rose,0,0,.246).scale.set(.875,.875,1.1)
const escutcheon=new T.Shape()
escutcheon.moveTo(-.085,.043)
escutcheon.bezierCurveTo(-.248,.138,-.186,.396,0,.396)
escutcheon.bezierCurveTo(.186,.396,.248,.138,.085,.043)
escutcheon.lineTo(.149,-.232);escutcheon.quadraticCurveTo(.156,-.265,.12,-.265)
escutcheon.lineTo(-.12,-.265);escutcheon.quadraticCurveTo(-.156,-.265,-.149,-.232)
escutcheon.lineTo(-.085,.043)
plaque(base,gold,escutcheon,.055,.4,.045,'Bezel')
plaque(base,mat(0x5a2431,.15,.42),escutcheon,.007,.5,.008,'Keyhole').scale.set(.90,.90,1)
const beads=[]
for(let j=0;j<56;j++){
 const v=shape.getPointAt(j/56)
 beads.push(new T.SphereGeometry(.016,6,4).translate(v.x*.938,v.y*.938,.255))
}
mesh(base,mergeGeometries(beads),pearl)
let hoop=group(lock,'Shackle'),rail=[]
hoop.position.set(-.486,.55,-.02)
rail.push(vec(0,0,0),vec(0,.54,0))
for(let i=0;i<=32;i++) rail.push(vec(.486-.486*cos(i*PI/32),.60+.486*sin(i*PI/32),0))
rail.push(vec(.972,.54,0),vec(.972,.075,0))
line(hoop,rail,.117,gold,false,58,12)
oval(hoop,gold,.972,.075,0,.117,.054,.117)
for (const s of [-1,1])mesh(base,new T.TorusGeometry(.128,.022,8,24),gold,.486*s,.824,-.02).rotation.x=PI/2
let bow=ribbon(base);bow.position.set(.64,.738,.293);bow.rotation.z=-.31;bow.scale.setScalar(.84)
// The pearl wings have overlapping plumes, each lifting away from its neighbour.
const silk=mat(0xfff6e8,.08,.29,'Vanilla pearl')
const peach=mat(0xffdaba,.08,.36,'Peach')
const plumes=[
  [1.03,.595,.18,.02],[.877,.2,.153,.045],[.666,-.135,.131,.064],[.4,-.31,.093,.055]
]
function feather(length,rise,r,z){
  const a=[],ix=[]
  const n=17,k=10
  for(let j=0;j<=n;j++){
    const angle=j/n*PI/2
    const t=sin(angle)**2
    const radius=r*(.004+Math.pow(sin(PI*t),.55))
    const y=rise*t+.2*t*(t-1)*length
    for(let i=0;i<k;i++){
      const u=tau*i/k
      a.push(length*t,y+radius*cos(u),z+.8*radius*sin(u)+.135*t*t)
      const p=j*k+i,q=j*k+(i+1)%k
      if(j<n)ix.push(p,q,p+k,q,q+k,p+k)
    }
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.setIndex(ix);g.computeVertexNormals()
  return g
}
for(const dir of [-1,1]){
  const wing=group(base,dir===1?'WingR':'WingL')
  wing.position.set(dir*.83,.03,-.054);wing.scale.x=dir
  mesh(wing,mergeGeometries(plumes.map(args=>feather(...args))),silk)
  oval(wing,peach,.194,.043,.022,.263,.243,.12)
  mesh(wing,mergeGeometries([[.55,.245,.109,.112],[.47,.027,.104,.105],[.35,-.178,.089,.103]].map(args=>feather(...args))),pearl)
}
// Cut the enamel, bezel and pearl trim at the midplane in model space.
// Interpolating normals at the seam keeps the reflection continuous when closed.
function cut(geo,dir){
 const src=geo.index?geo.toNonIndexed():geo
 const {position:p,normal:n}=src.attributes,xyz=[],normals=[]
 const vertex=i=>({p:vec().fromBufferAttribute(p,i),n:vec().fromBufferAttribute(n,i)})
 for(let i=0;i<p.count;i+=3){
   const tri=[vertex(i),vertex(i+1),vertex(i+2)],polygon=[]
   for(let j=0;j<3;j++){
     const a=tri[j],b=tri[(j+1)%3]
     if(a.p.x*dir>=0)polygon.push(a)
     if(a.p.x*b.p.x<0){
       const t=a.p.x/(a.p.x-b.p.x)
       polygon.push({p:a.p.clone().lerp(b.p,t),n:a.n.clone().lerp(b.n,t).normalize()})
     }
   }
   for(let j=1;j<polygon.length-1;j++)for(const a of [polygon[0],polygon[j],polygon[j+1]]){
     xyz.push(...a.p);normals.push(...a.n)
   }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 g.setAttribute('normal',new T.Float32BufferAttribute(normals,3))
 return mergeVertices(g)
}
const halves=[group(lock,'West'),group(lock,'East')]
for(const o of [...base.children]){
 if(!o.isMesh){
   halves[o.position.x<0?0:1].add(o)
   continue
 }
 o.updateMatrix()
 const g=o.geometry.applyMatrix4(o.matrix)
 g.deleteAttribute('uv')
 for(const dir of [-1,1]){
   const clipped=cut(g,dir)
   if(clipped.attributes.position.count)mesh(halves[dir<0?0:1],clipped,o.material)
 }
}
lock.remove(base)
halves[0].add(hoop)
for(const [i,half] of halves.entries()){
 // Champagne cut faces, recessed ruby liner and matching catch pins.
 const dir=i?1:-1
 const panel=new T.Shape()
 panel.moveTo(-.4,-.18);panel.quadraticCurveTo(-.39,-.84,0,-.944)
 panel.quadraticCurveTo(.39,-.84,.4,-.18)
 panel.lineTo(.4,.24);panel.quadraticCurveTo(.36,.55,0,.55)
 panel.quadraticCurveTo(-.36,.55,-.4,.24);panel.closePath()
 const side=mesh(half,new T.ShapeGeometry(panel),gold,dir*.002)
 side.rotation.y=-dir*PI/2
 for(const y of [-.51,.37]){
   const pin=mesh(half,new T.CylinderGeometry(.046,.046,i?.022:.144,12),i?edge:gold,i?.015:.066,y,.006)
   pin.rotation.z=PI/2
 }
}
// Antique key, shaft pointing along X, tip at its rotation origin.
const key=group(lock,'Key')
function spindle(x,len,r,finish=gold){
 const shaft=mesh(key,new T.CylinderGeometry(r,r,len,16),finish,x,0,0)
 shaft.rotation.z=PI/2
}
spindle(.398,.785,.043)
for(const x of [.104,.61,.68,.739])spindle(x,.038,.072)
for(const x of [.057,.18])mesh(key,new T.BoxGeometry(.068,x>.1?.166:.128,.069),gold,x,-.092,0)
line(key,rim.filter((_,i)=>!(i%2)).map(p=>vec(.987+p.y*.246,p.x*.237,0)),.04,gold,true,48,9)
oval(key,rose,.964,0,0,.094,.094,.066)
oval(key,pearl,.966,0,.054,.045)
oval(key,pearl,.966,0,-.054,.045)
await save(lock,'lock')
if(process.argv.includes('--lock-only'))process.exit(0)

let heart=group(null,'Heart')
mesh(heart,puff(rim,.55,32,.81),mat(0xf64983,.26,.16,'Ruby'))
await save(heart,'heart')
let starpts=[]
for(let j=0;j<10;j++){
 let a=PI/2+j*PI/5,s=j%2?.566:1
 starpts.push(new T.Vector2(s*cos(a),s*sin(a)))
}
let rounded=new T.Shape()
for(let i=0;i<10;i++){
 let v=starpts[i],l=v.clone().lerp(starpts[(i+9)%10],.225),r=v.clone().lerp(starpts[(i+1)%10],.225)
 i?rounded.lineTo(l.x,l.y):rounded.moveTo(l.x,l.y)
 rounded.quadraticCurveTo(v.x,v.y,r.x,r.y)
}
rounded.closePath()
let star=group(null,'Wish')
mesh(star,puff(rounded.getSpacedPoints(70).slice(0,-1),.34,18,.67),gold)
await save(star,'star')
const {makeBalloons}=await import('./balloons.mjs')
await makeBalloons({save,mat,mesh,group,line,ribbon,vec,gold,pearl,berry,edge,rose})
let env=group(null,'Envelope')
let rect=new T.Shape();rect.moveTo(-1,.6);rect.lineTo(1,.6);rect.lineTo(1,-.6);rect.lineTo(-1,-.6);rect.closePath()
plaque(env,mat(0xffe0cb),rect,.062,0,.036)
let flap=new T.Shape();flap.moveTo(-1,0);flap.lineTo(-.08,-.724);flap.quadraticCurveTo(0,-.787,.08,-.724);flap.lineTo(1,0);flap.closePath()
let top=group(env,'Flap');top.position.set(0,.6,.118)
plaque(top,mat(0xffefd9),flap,.03,0,.018)
line(top,[vec(-.965,-.052,.05),vec(0,-.76,.05),vec(.965,-.052,.05)],.013,gold,false,64)
for (const s of [-1,1]) line(env,[vec(s*.99,-.59,.103),vec(s*.29,-.0,.103)],.008,gold,false,4)
let seal=group(top,'Seal'); seal.position.set(0,-.702,.078)
oval(seal,berry,0,0,0,.23,.23,.067)
mesh(seal,new T.TorusGeometry(.20,.012,8,32),gold,0,0,.044)
mesh(seal,puff(rim,.48,20),gold,0,0,.067).scale.setScalar(.11)
await save(env,'envelope')


// A small sculpted posy attached to the portrait. Share its geometry on both sides.
const garden=group(null,'Garden')
const bloom=[mat(0xff97b8),mat(0xfff4cd),mat(0xf95174),mat(0x92c3a1),gold]
const petals=bloom.map(()=>[])
function detail(color,x,y,z,rx,ry,rz,angle){
 let obj=new T.SphereGeometry(1,12,9)
 obj.scale(rx,ry,rz);obj.rotateZ(angle);obj.translate(x,y,z)
 petals[color].push(obj)
}
for(let [x,y,z,len,angle] of [[-.34,.43,-.17,.414,-.11],[-.48,.329,-.1,.324,.85],[-.25,-.36,-.2,.4,.39],[.37,-.34,-.11,.39,-1.4],[.42,-.09,-.13,.32,-1.07]]){
  detail(3,x,y,z,.132,len,.066,angle)
}
for(const [x,y,z,r,count,col] of [[-.155,.01,0,.494,8,0],[.337,-.221,.119,.30,7,1],[.22,.31,-.069,.255,6,2],[-.51,-.345,.137,.209,6,1],[-.473,.391,.02,.163,5,1]]){
  for(let i=0;i<count;i++){
    const a=tau*i/count
    detail(col,x+cos(a)*r*.56,y+sin(a)*r*.56,z,r*.46,r*.277,r*.21,a)
  }
  detail(4,x,y,z+r*.165,r*.33,r*.33,r*.241,0)
}
petals.forEach((geo,i)=>mesh(garden,mergeGeometries(geo),bloom[i]))
await save(garden,'posy')
// Veins are the negative spaces between the scalloped scale patches.
// The curved membrane of each wing folds about a separate thorax pivot.
const fly=group(null,'Butterfly')
const ink=mat(0x241933,.09,.36),cream=mat(0xfff2bd,.1,.29)
const satin=new T.MeshStandardMaterial({name:'Iridescent scales',side:T.DoubleSide,vertexColors:true,roughness:.33,metalness:.19})
function pairWing(rear){
 const parts=[]
 const shape=(path,z,color)=>{
   const g=new T.ShapeGeometry(path,6)
   const v=g.attributes.position,colors=[]
   for(let i=0;i<v.count;i++){
     const x=v.getX(i),y=v.getY(i)
     v.setZ(i,z+.126*x*x+.034*y*y+.015*sin(y*12)*x)
     const col=color?new T.Color(color):new T.Color(0x663acd).lerp(new T.Color(0x198adf),Math.min(1,x*1.9))
       .lerp(new T.Color(0x71fff1),Math.pow(sin(x*4.1+y*.64),4)*.72)
     colors.push(col.r,col.g,col.b)
   }
   g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
   g.computeVertexNormals();parts.push(g)
 }
 const end=rear?[[.87,-.008],[.87,-.198],[.765,-.401],[.579,-.535],[.419,-.584],[.274,-.556],[.093,-.465]]:
   [[.247,.59],[.542,.744],[.879,.788],[1.055,.66],[1.015,.401],[.963,.204],[.91,.052],[.819,-.057]]
 const root=rear?[.029,.012]:[.022,.097]
 const outline=new T.Shape()
 outline.moveTo(...root)
 outline.quadraticCurveTo(...(rear?[.55,.098]:[.11,.448]),...end[0])
 for(let j=1;j<end.length;j++){
   const [x,y]=end[j],[a,b]=end[j-1]
   outline.quadraticCurveTo((a+x)*.5+(b-y)*.25,(b+y)*.5+(x-a)*.25,x,y)
 }
 outline.quadraticCurveTo(...(rear?[.046,-.351]:[.14,-.141]),...root)
 shape(outline,0,0x201731)
 for(let j=1;j<end.length;j++){
   const [x,y]=end[j],[a,b]=end[j-1]
   function polar(r,f){
     return [root[0]+r*(a+(x-a)*f-root[0]),root[1]+r*(b+(y-b)*f-root[1])]
   }
   const L=rear?.84:j===1?.89:j<4?.71:.825
   const cell=new T.Shape()
   cell.moveTo(...polar(.076,.5))
   cell.quadraticCurveTo(...polar(.39,-.023),...polar(L-.08,.083))
   cell.bezierCurveTo(...polar(L+.03,.13),...polar(L+.057,.76),...polar(L-.024,.9))
   cell.quadraticCurveTo(...polar(.46,.87),...polar(.076,.5))
   shape(cell,.014)
   for(let m=0;m<2;m++){
     const dot=new T.Shape()
     dot.absellipse(...polar(.934,m?.73:.28),m?.014:.023,m?.017:.032,0,tau,false,Math.atan2(b,a))
     shape(dot,.017,m?0xffdc9e:0xfff5d9)
   }
   if(!rear&&j<=3){
     const dot=new T.Shape()
     dot.absellipse(...polar(.823,.5),.05,.028,0,tau,false,Math.atan2(b,a))
     shape(dot,.017,0xf3f5ff)
   }
 }
 const g=mergeGeometries(parts)
 g.rotateX(.06)
 return g
}
const front=pairWing(false),back=pairWing(true)
for(const dir of [-1,1]){
 const side=dir<0?'Left':'Right'
 const wing=group(fly,side);wing.scale.x=dir
 mesh(wing,front,satin,0,0,.025)
 mesh(wing,back,satin,0,0,-.009,'Lower'+side)
 line(fly,[vec(0,.19,.084),vec(dir*.043,.34,.13),vec(dir*.199,.487,.133)],.009,ink,false,12,5)
 oval(fly,ink,dir*.199,.487,.133,.018,.031,.017)
 for(let j=0;j<3;j++)line(fly,[vec(0,.11-j*.068,0),vec(dir*.095,.119-j*.079,-.062),vec(dir*.16,.18-j*.152,-.133)],.008,ink,false,6,4)
}
oval(fly,ink,0,-.162,.063,.044,.247,.043)
oval(fly,ink,0,.087,.061,.068,.135,.068)
oval(fly,ink,0,.22,.082,.06)
for(let j=0;j<4;j++)oval(fly,cream,0,-.076-.068*j,.106,.024,.009,.007)
await save(fly,'butterfly')
