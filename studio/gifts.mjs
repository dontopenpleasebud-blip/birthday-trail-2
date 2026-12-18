// Hand-built enamel jewelry, silk ribbon, star, balloon and stationery geometry.
import * as T from 'three'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {mergeGeometries,mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js'
import {writeFile} from 'node:fs/promises'
globalThis.FileReader = class {
 async readAsArrayBuffer(blob){this.result=await blob.arrayBuffer();this.onloadend?.()}
}
const save=async(object,name)=>{
 const data=await new GLTFExporter().parseAsync(object,{binary:true})
 await writeFile('dist/models/'+name+'.glb',Buffer.from(data))
}
const {PI,sin,cos}=Math, tau=PI*2
const vec=(...a)=>new T.Vector3(...a)
const mat=(color,metalness=0,roughness=.34,name='')=>new T.MeshStandardMaterial({color,metalness,roughness,name})
const gold=mat(0xffc56b,.88,.18,'Champagne'),pearl=mat(0xfff1da,.14,.23,'Pearl'),pink=mat(0xfc6c96,.2,.19,'Enamel'),edge=mat(0xd53e6c,.28,.21),berry=mat(0xe93462,.12,.27,'Silk'),rose=mat(0xff86a5,.19,.21,'Lacquer')
const group=(p,name)=>{let o=new T.Group;o.name=name;p?.add(o);return o}
const mesh=(p,geo,m,x=0,y=0,z=0,name='')=>{let o=new T.Mesh(geo,m);o.name=name;o.position.set(x,y,z);p?.add(o);return o}
const oval=(p,m,x,y,z,a,b=a,c=a)=>{let o=mesh(p,new T.SphereGeometry(1,28,18),m,x,y,z);o.scale.set(a,b,c);return o}
const line=(p,pts,r,m,closed=false,n=60,k=12)=>mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts,closed),n,r,k,closed),m)
const shape=new T.Shape()
shape.moveTo(0,.545)
shape.bezierCurveTo(-.42,1.12,-1.03,.83,-1.03,.268)
shape.bezierCurveTo(-1.03,-.18,-.55,-.53,-.12,-.886)
shape.quadraticCurveTo(0,-.997,.12,-.886)
shape.bezierCurveTo(.55,-.53,1.03,-.18,1.03,.268)
shape.bezierCurveTo(1.03,.83,.42,1.12,0,.545)
const rim=shape.getSpacedPoints(128).slice(0,-1)
const border=(p,m,s,z,rad)=>line(p,rim.map(a=>vec(a.x*s,a.y*s,z)),rad,m,true,144,10)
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
 let g=new T.ExtrudeGeometry(path,{depth,bevelSize:bevel,bevelThickness:bevel,bevelSegments:7,curveSegments:12})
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
mesh(base,puff(rim,.412,42,.43),pink)
border(base,gold,1.0,0,.049)
border(base,gold,.881,.315,.032)
border(base,edge,.84,.319,.012)
mesh(base,puff(rim,.162,28,.68),rose,0,0,.246).scale.set(.875,.875,1.1)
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
 beads.push(new T.SphereGeometry(.015,8,6).translate(v.x*.938,v.y*.938,.255))
}
mesh(base,mergeGeometries(beads),pearl)
let hoop=group(lock,'Shackle'),rail=[]
hoop.position.set(-.486,.55,-.02)
rail.push(vec(0,0,0),vec(0,.54,0))
for(let i=0;i<=32;i++) rail.push(vec(.486-.486*cos(i*PI/32),.60+.486*sin(i*PI/32),0))
rail.push(vec(.972,.54,0),vec(.972,.075,0))
line(hoop,rail,.117,gold,false,108,26)
oval(hoop,gold,.972,.075,0,.117,.054,.117)
for (const s of [-1,1])mesh(base,new T.TorusGeometry(.128,.022,12,36),gold,.486*s,.824,-.02).rotation.x=PI/2
let bow=ribbon(base);bow.position.set(.64,.738,.293);bow.rotation.z=-.31;bow.scale.setScalar(.84)
await save(lock,'lock')
let heart=group(null,'Heart')
mesh(heart,puff(rim,.55,44,.81),mat(0xf64983,.26,.16,'Ruby'))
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
mesh(star,puff(rounded.getSpacedPoints(90).slice(0,-1),.34,26,.67),gold)
await save(star,'star')
let ball=group(null,'Balloon'),latex=mat(0xff719c,.22,.21,'Latex')
let rubber=new T.SphereGeometry(1,44,40)
let a=rubber.attributes.position
for(let i=0;i<a.count;i++){
 let y=a.getY(i),w=.86+.12*y-.1*y*y
 a.setXYZ(i,a.getX(i)*w,y*1.072,a.getZ(i)*w)
}
rubber.computeVertexNormals()
mesh(ball,rubber,latex,0,0,0,'Shell')
mesh(ball,new T.ConeGeometry(.092,.16,24),latex,0,-1.112,0,'Knot')
line(ball,[vec(0,-1.1,0),vec(.04,-1.45,.02),vec(-.08,-1.94,.08),vec(.07,-2.22,0),vec(-.05,-2.74,0)],.009,gold,false,46,5).name='Thread'
let b=ribbon(ball);b.scale.setScalar(.36);b.position.set(0,-1.09,.08);b.rotation.z=-.17
await save(ball,'balloon')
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

