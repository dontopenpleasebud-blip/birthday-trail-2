import * as T from 'three'
// A continuous circular orbit tilted towards the camera. The same
// projected bounds position the accessible controls and 3D prints.
export function orbitPoint(a,w,h){
  const z=Math.sin(a)
  return {x:.392*w*Math.cos(a),y:Math.min(h*.258,w*.162)*z*(1+.16*z),
    depth:.365*w*z,scale:.833+.167*z,angle:.136*Math.cos(a),light:.865+.135*z}
}
export function orbitGallery(scene,s){
  const cards=[]
  const plane=new T.PlaneGeometry(1,1)
  const mounted=document.querySelector('#cosmos')
  function make(el){
    const img=el.querySelector('img')
    if(!img.complete||!img.naturalWidth)return
    const paper=document.createElement('canvas')
    paper.width=320;paper.height=400
    const c=paper.getContext('2d')
    if(!c||!c.roundRect)return
    const g=c.createLinearGradient(0,0,300,410)
    for(let [x,color] of [[0,'#ffdd79'],[.31,'#fffaf1'],[.58,'#e99039'],[.83,'#ffea92'],[1,'#da8844']])g.addColorStop(x,color)
    c.fillStyle=g;c.beginPath();c.roundRect(0,0,320,400,28);c.fill()
    c.beginPath();c.roundRect(11,11,298,378,18);c.clip()
    const scale=Math.max(298/img.naturalWidth,378/img.naturalHeight)
    const x=img.naturalWidth*scale,y=img.naturalHeight*scale
    c.drawImage(img,(320-x)*.5,11+(378-y)*.3,x,y)
    const map=new T.CanvasTexture(paper)
    map.colorSpace=T.SRGBColorSpace;map.anisotropy=2
    const material=new T.MeshBasicMaterial({map,alphaTest:.5,toneMapped:false})
    const mesh=new T.Mesh(plane,material)
    mesh.visible=false;scene.add(mesh)
    return mesh
  }
  function draw(w,h,heartReady){
    if(s.chapter!=='finale'||s.overPool||!heartReady){
      cards.forEach((m,i)=>{if(m?.visible){m.visible=false;s.memoryCards[i].classList.remove('printed')}})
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
      mesh.scale.set(size,1.25*size,1)
      mesh.rotation.z=-item.angle
      mesh.visible=size>.25
      mesh.position.set(r.left+r.width*.5-w*.5+item.x,h*.5-r.top-r.height*.5-item.y,item.depth)
      mesh.material.color.setScalar(item.light)
    })
  }
  return draw
}
