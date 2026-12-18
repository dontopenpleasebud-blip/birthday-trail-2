import {asset} from './resource.js'
// A printable card made in the visitor's browser from the selected memory.
function picture(url){
  return new Promise((resolve,reject)=>{
    const img=new Image()
    img.onload=()=>resolve(img);img.onerror=reject;img.src=asset(url)
  })
}
export async function card(url, caption, signature, status){
  if(status.dataset.working)return
  status.dataset.working='true';status.textContent='Making your card…'
  try{
    const [sky,photo,mochi,cocoa,heart]=await Promise.all([
      picture('mobile.webp'),picture(url),picture('stills/mochi.webp'),
      picture('stills/cocoa.webp'),picture('stills/heart.webp'),
      document.fonts.load('700 178px Corinthia'),document.fonts.load('44px Delius')
    ])
    const canvas=document.createElement('canvas')
    canvas.width=1200;canvas.height=1660
    const c=canvas.getContext('2d')
    c.drawImage(sky,0,0,1200,1660)
    c.fillStyle='#fff8ed30';c.fillRect(0,0,1200,1660)
    c.strokeStyle='#fff6d8';c.lineWidth=4
    c.beginPath();c.roundRect(35,35,1130,1590,55);c.stroke()
    c.fillStyle='#9b2654';c.textAlign='center'
    c.font='44px Delius';c.fillText('Happy Birthday',600,135)
    c.font='700 182px Corinthia';c.fillText('Bhargavi',600,273,975)
    for(const x of [337,863])c.drawImage(heart,x-24,91,48,48)
    const w=724,h=785,x=(1200-w)/2,y=365
    c.save()
    c.translate(600,y+h/2)
    c.rotate(-.04)
    c.translate(-600,-y-h/2)
    c.shadowColor='#951c4b55';c.shadowBlur=46;c.shadowOffsetY=21
    c.fillStyle='#fff9ef';c.fillRect(x-26,y-26,w+52,h+68)
    c.shadowColor='transparent'
    c.strokeStyle='#f4c282';c.lineWidth=3;c.strokeRect(x-15,y-15,w+30,h+30)
    const scale=Math.max(w/photo.naturalWidth,h/photo.naturalHeight)
    const pw=w/scale,ph=h/scale
    c.drawImage(photo,(photo.naturalWidth-pw)*.5,(photo.naturalHeight-ph)*.3,pw,ph,x,y,w,h)
    c.restore()
    c.drawImage(mochi,45,960,310,310)
    c.drawImage(cocoa,846,960,310,310)
    c.fillStyle='#682139';c.font='43px Delius'
    const lines=['']
    for(const word of caption.trim().split(/\s+/)){
      const line=(lines.at(-1)+' '+word).trim()
      if(c.measureText(line).width>930&&lines.at(-1))lines.push(word)
      else lines[lines.length-1]=line
    }
    lines.forEach((line,i)=>c.fillText(line,600,1354+(i-(lines.length-1)/2)*53,960))
    c.font='700 89px Corinthia';c.fillStyle='#9b2254'
    c.fillText(signature,600,1537,902)
    const data=await new Promise(done=>canvas.toBlob(done,'image/jpeg',.95))
    if(!data)throw Error()
    const link=document.createElement('a')
    link.download='Bhargavi-birthday-card.jpg';link.href=URL.createObjectURL(data)
    link.textContent='Download your card'
    status.replaceChildren(link)
    link.click()
    setTimeout(()=>URL.revokeObjectURL(link.href),120000)
  }catch{status.textContent='Couldn’t make the card. Try again once your photo loads.'}
  finally{delete status.dataset.working}
}
