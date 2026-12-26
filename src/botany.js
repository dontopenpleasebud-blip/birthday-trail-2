import * as T from 'three'
import {ease} from './poses.js'
const {PI,sin,cos,pow,max,min}=Math

// Batch the movable petals, sepals and pollen into one draw per bloom.
// t runs up the midrib and q across it. Both surfaces catch transmitted light.
export function flower(id,economy=false){
  const u=economy?7:11,v=economy?6:10
  const points=[],faces=[],layers=[]
  for(let row=-1;row<=3;row++){
    const n=row<0?6:10-row
    for(let i=0;i<n;i++){
      const a=2*PI*i/n+.772*row+.043*sin(i*23)+id*1.1
      const leaf=row<0
      const length=(.82-.131*row)*(1+.054*sin(i*8+row))
      const first=points.length
      for(let j=0;j<=u;j++){
        const t=j/u
        const width=leaf?.21*sin(PI*t):(.39+.04*row)*pow(sin(PI*t*.87),.8)*(.55+.85*t)
        for(let k=0;k<=v;k++){
          const q=2*k/v-1,cup=q*q
          const f=t+(leaf?0:t**4*(.074*sin(PI*cup)-.13*cup**3))
          const r=width*q+.072*t*t
          const vein=.026*cos(q*25)*t
          const hue=id===1?.022:id===2?.868:.935
          const light=.28+.4*f+.093*cup+.082*t**7+vein-.021*row+.038*cos(2*a+t)
          const col=new T.Color().setHSL(leaf?.381+.052*t:hue+.048*t,leaf?.32:.92,leaf?.22+.212*t-.08*q:light,T.SRGBColorSpace)
          const idx=points.length
          if(j&&k)faces.push(idx-v-2,idx-v-1,idx,idx-v-2,idx,idx-1)
          points.push({f,arc:.138*sin(PI*f),r,rise:.118*sin(PI*f)+cup*width*.33+.025*t*sin(8*q+a),col,
            transmission:leaf?.035:(.13+.62*f**3+.25*cup)*(.74+.26*sin(q*16))})
        }
      }
      layers.push({a,first,last:points.length,length,row})
    }
  }
  const core=points.length
  for(let j=0;j<56;j++){
    const a=2.39996*j,r=.023*Math.sqrt(j),x=r*cos(a),y=r*sin(a),z=.44-r*.43
    const idx=points.length
    points.push({x,y,z,col:new T.Color(0xfffee2)})
    for(let k=0;k<6;k++){
      const b=k*PI/3
      points.push({x:x+.031*cos(b),y:y+.031*sin(b),z:z-.038,col:new T.Color(j%3?0xffaa1c:0xe86a1d)})
      faces.push(idx,idx+k+1,idx+1+(k+1)%6)
    }
  }
  const geo=new T.BufferGeometry()
  const attr=()=>new T.BufferAttribute(new Float32Array(points.length*3),3).setUsage(T.DynamicDrawUsage)
  const pos=attr(),rgb=attr()
  geo.setIndex(faces);geo.setAttribute('position',pos);geo.setAttribute('color',rgb)
  const mesh=new T.Mesh(geo,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,toneMapped:false}))
  mesh.frustumCulled=false
  let last=-10,old=-1,before=-1
  mesh.grow=({open=1,scatter=0,time=0,sun=0}={})=>{
    if(old===open&&before===scatter&&Math.abs(time-last)<(economy?.11:.055))return
    last=time;old=open;before=scatter
    for(const {a,first,last,length,row} of layers){
      const leaf=row<0
      const bloom=ease((open-row*.125-.04*(1+sin(8*a)))/.54)
      const drift=ease((scatter-.043*(row+1)-.06*(1+sin(3*a)))/.69)
      const angle=.14+row*.023+(leaf?1.76:1.64-.256*row)*bloom+.032*sin(a*3+time)
      const az=a+.09*bloom+drift*(1.1+sin(5*a))
      const c=cos(az),d=sin(az),out=sin(angle),up=cos(angle)
      const size=length*(1-.97*drift)*(leaf?.46+.54*bloom:1)
      const x=drift*(2.55+.89*cos(5*a))*cos(a+drift),y=drift*(1.59*sin(a+drift)+.55)
      const glow=(.42+.28*sin(time*.84+a)+.76*max(0,cos(a-2.25+sun)))*(.56+.44*bloom)
      for(let p=first;p<last;p++){
        const {f,arc,r,rise,col,transmission}=points[p]
        const l=size*(f*out+arc)+.047,h=size*r*(.55+.45*bloom)
        pos.setXYZ(p,x+c*l-d*h,y+d*l+c*h,size*(f*up+rise)+row*.057)
        const light=glow*transmission
        rgb.setXYZ(p,col.r+light,col.g+light*.62,col.b+light*.33)
      }
    }
    const seed=ease((open-.55)/.38)*(1-ease(scatter*2))
    for(let p=core;p<points.length;p++){
      const {x,y,z,col}=points[p]
      pos.setXYZ(p,x*seed,y*seed,z*seed)
      rgb.setXYZ(p,col.r,col.g,col.b)
    }
    pos.needsUpdate=rgb.needsUpdate=true
    mesh.rotation.set(-.68+.52*open+.07*sin(time*.78),.21*cos(id+time*.41),.13*sin(time*.64))
    mesh.scale.setScalar((.68+.32*open)*(1-ease((scatter-.77)/.23)))
  }
  mesh.grow({open:0})
  return mesh
}
