import * as T from 'three'
// A tilted loop shared by the gold thread, 3D portraits and touch targets.
// Speed up the tightly curved ends so neighbouring faces keep their spacing.
export function orbitPoint(a,w,h){
  const angle=a+.128*Math.sin(2*a)
  const z=Math.sin(angle),x=.402*w*Math.cos(angle)
  const y=Math.min(h*.246,w*.17)*z*(1+.105*z)-x*.104
  return {x,y,z,depth:.365*w*z,scale:.822+.178*z,
    angle:.036*Math.cos(angle),light:.856+.144*z}
}
export function orbitThread(w,h){
  const path=[]
  for(let i=0;i<=144;i++){
    const p=orbitPoint(Math.PI*(.5+i/72),w,h)
    path.push((i?'L':'M')+(w*.5+p.x).toFixed(2)+' '+(h*.5+p.y).toFixed(2))
  }
  return path.join('')+'Z'
}
// Open from the nearest point, spreading the frames along both sides.
export function fan(i,count,age,turn){
  const offset=(i>count/2?i-count:i)*2*Math.PI/count
  const u=Math.max(0,Math.min(1,(age-.1)/1.64))
  const spread=u*u*(3-2*u)
  const a=Math.PI/2+turn+offset*spread
  const v=Math.max(0,Math.min(1,(age-.12-.113*Math.abs(offset))/.64))
  return {a,scale:v*v*(3-2*v),spread}
}
export function orbitGallery(scene,s){
  const cards=[]
  const plane=new T.PlaneGeometry(1,1)
  const mounted=document.querySelector('#cosmos')
  function make(el){
    const img=el.querySelector('img')
    if(!img?.complete||!img.naturalWidth)return
    const paper=document.createElement('canvas')
    paper.width=320;paper.height=352
    const c=paper.getContext('2d')
    if(!c||!c.roundRect)return
    const g=c.createLinearGradient(0,0,300,362)
    for(let [x,color] of [[0,'#ffdd79'],[.31,'#fffaf1'],[.58,'#e99039'],[.83,'#ffea92'],[1,'#da8844']])g.addColorStop(x,color)
    c.fillStyle=g;c.beginPath();c.roundRect(0,0,320,352,51);c.fill()
    c.beginPath();c.roundRect(11,11,298,330,40);c.clip()
    const scale=Math.max(298/img.naturalWidth,330/img.naturalHeight)
    const x=img.naturalWidth*scale,y=img.naturalHeight*scale
    c.drawImage(img,(320-x)*.5,11+(330-y)*.3,x,y)
    const map=new T.CanvasTexture(paper)
    map.colorSpace=T.SRGBColorSpace;map.anisotropy=2
    const material=new T.MeshBasicMaterial({map,alphaTest:.5,toneMapped:false})
    const mesh=new T.Mesh(plane,material)
    mesh.visible=false;scene.add(mesh)
    return mesh
  }
  function draw(w,h,heartReady){
    if(s.overPool||!heartReady){
      cards.forEach((m,i)=>{if(m){m.visible=false;s.memoryCards[i].classList.remove('printed')}})
      return
    }
    const gallery=s.memoryCards||[]
    const r=mounted.getBoundingClientRect()
    const iw=gallery[0]?.offsetWidth||0
    gallery.forEach((el,i)=>{
      const item=el.orbit
      if(!item||!iw)return
      const mesh=cards[i]??=make(el)
      if(!mesh)return
      el.classList.add('printed')
      const size=iw*item.scale
      mesh.scale.set(size,1.1*size,1)
      mesh.rotation.z=-item.angle
      mesh.visible=size>.25
      mesh.position.set(r.left+r.width*.5-w*.5+item.x,h*.5-r.top-r.height*.5-item.y,item.depth)
      mesh.material.color.setScalar(item.light)
    })
  }
  return draw
}
