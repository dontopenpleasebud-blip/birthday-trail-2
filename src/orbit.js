import * as T from 'three'
// The editor and content file use one-based photo numbers. Invalid or
// repeated entries never displace an available photograph.
export function favourites(count,chosen=[],limit=5){
  const pool=[...Array(count).keys()]
  const selected=Array.isArray(chosen)?chosen.filter(Number.isInteger).map(n=>n-1):[]
  return [...new Set([...selected,...pool])].filter(i=>i>=0&&i<count).slice(0,limit)
}
// A tilted loop shared by the gold thread, 3D portraits and touch targets.
// Speed up the tightly curved ends so neighbouring faces keep their spacing.
export function orbitPoint(a,w,h){
  const wide=Math.max(0,Math.min(1,(w/Math.max(h,1)-1.55)/1.25))
  const angle=a+(.15+.13*wide)*Math.sin(2*a)+(.02+.03*wide)*Math.sin(4*a)
  const z=Math.sin(angle),x=(.391+.029*wide)*w*Math.cos(angle)
  const y=Math.min(h*.313,w*.194)*z-x*Math.min(.104,.21*h/Math.max(w,1))
  return {x,y,z,depth:.33*w*z,scale:.89+.11*z,
    angle:.071*Math.cos(angle)+.023*Math.sin(2*angle),yaw:-.24*Math.cos(angle),light:.85+.15*z}
}

// Only run on a change of stage size. Bound both neighbouring tilted
// cards all the way around the ellipse, including the two narrow bends.
export function orbitLayout(w,h,available){
  if(!w||!h)return {count:Math.min(5,available),size:52}
  let count=Math.min(available,w>=840?10:w>=730?9:w>=624?8:w>=515?7:w>=400?6:5)
  function frame(a){
    const p=orbitPoint(a,w,h),tilt=Math.abs(p.angle)
    return {...p,dx:.5*p.scale*(1+1.1*tilt),dy:.5*p.scale*(1.1+tilt)}
  }
  for(;;count--){
    let room=Math.min(.174*w,.32*h,108)
    for(let j=0;j<360;j++){
      const a=Math.PI*j/180,p=frame(a)
      room=Math.min(room,(w*.5-Math.abs(p.x)-2)/p.dx,(h*.5-Math.abs(p.y)-2)/p.dy)
      if(count>1){
        const q=frame(a+Math.PI*2/count)
        room=Math.min(room,Math.max((Math.abs(p.x-q.x)-4)/(p.dx+q.dx),
          (Math.abs(p.y-q.y)-4)/(p.dy+q.dy)))
      }
    }
    if(room>=57||count<=5)return {count,size:Math.max(1,Math.floor(room))}
  }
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
  const v=Math.max(0,Math.min(1,(age-.25-.30*Math.abs(offset))/.77))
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
    if(!c)return
    function frame(x,y,w,h,r){
      c.beginPath()
      if(c.roundRect)c.roundRect(x,y,w,h,r)
      else{
        c.moveTo(x+r,y)
        c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r)
        c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r)
        c.closePath()
      }
    }
    const g=c.createLinearGradient(0,0,300,362)
    for(let [x,color] of [[0,'#ffdd79'],[.31,'#fffaf1'],[.58,'#e99039'],[.83,'#ffea92'],[1,'#da8844']])g.addColorStop(x,color)
    c.fillStyle=g;frame(0,0,320,352,51);c.fill()
    frame(11,11,298,330,40);c.clip()
    const scale=Math.max(298/img.naturalWidth,330/img.naturalHeight)
    const x=img.naturalWidth*scale,y=img.naturalHeight*scale
    c.drawImage(img,(320-x)*.5,11+(330-y)*.3,x,y)
    const map=new T.CanvasTexture(paper)
    map.colorSpace=T.SRGBColorSpace;map.anisotropy=2
    const material=new T.MeshBasicMaterial({map,alphaTest:.5,toneMapped:false})
    const mesh=new T.Mesh(plane,material)
    mesh.visible=false;scene.add(mesh)
    mesh.userData.missing=!!img.dataset.missing
    return mesh
  }
  function draw(w,h,heartReady){
    const gallery=s.memoryCards||[]
    while(cards.length>gallery.length){
      const old=cards.pop()
      if(old){scene.remove(old);old.material.map.dispose();old.material.dispose()}
    }
    if(s.overPool||!heartReady){
      cards.forEach((m,i)=>{if(m){m.visible=false;s.memoryCards[i].classList.remove('printed')}})
      return
    }
    const r=mounted.getBoundingClientRect()
    const iw=gallery[0]?.offsetWidth||0
    gallery.forEach((el,i)=>{
      const item=el.orbit
      if(!item||!iw)return
      if(cards[i]?.userData.missing&&!el.querySelector('img')?.dataset.missing){
        const old=cards[i]
        scene.remove(old);old.material.map.dispose();old.material.dispose()
        cards[i]=null;el.classList.remove('printed')
      }
      const mesh=cards[i]??=make(el)
      if(!mesh)return
      el.classList.add('printed')
      const size=iw*item.scale
      mesh.scale.set(size,1.1*size,1)
      mesh.rotation.set(0,item.yaw,-item.angle,'ZYX')
      mesh.visible=size>.25
      mesh.position.set(r.left+r.width*.5-w*.5+item.x,h*.5-r.top-r.height*.5-item.y,item.depth)
      mesh.material.color.setScalar(item.light)
    })
  }
  return draw
}
