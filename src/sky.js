// A necklace of fixed stars traces a heart. The planes holding the photos
// and ruby are in front of the entire sky, including the connecting lines.
export function heartStar(t){
  const a=2*Math.PI*t
  const y=-13*Math.cos(a)+5*Math.cos(2*a)+2*Math.cos(3*a)+Math.cos(4*a)
  return [50+48*Math.sin(a)**3,50+(y-2.55)*3.19]
}
export function starMap(w,h){
  const path=points=>points.map(([x,y],i)=>(i?'L':'M')+(x*w/100).toFixed(2)+' '+(y*h/100).toFixed(2)).join('')
  const outline=Array.from({length:38},(_,i)=>heartStar(i/38))
  const webs=[[2,5,7,2],[6,9,11,6],[11,13,17,11],[25,28,32,25],[29,32,35,29],[33,35,37,33]]
  return {heart:path(outline)+'Z',links:webs.map(ids=>path(ids.map(i=>outline[i]))).join('')}
}

export function littleNotes(root,notes,reduced){
  let index=0
  const text=root.querySelector('p'),number=root.querySelector('small')
  const [prev,next]=root.querySelectorAll('button')
  function show(i){
    index=(i+notes.length)%notes.length
    number.textContent='A note for you  ·  '+(index+1)+' / '+notes.length
    text.textContent=notes[index]
    if(!reduced)text.animate([{opacity:.28,translate:'0 4px'},{opacity:1,translate:'0 0'}],{duration:360,easing:'ease-out'})
  }
  prev.onclick=()=>show(index-1)
  next.onclick=()=>show(index+1)
  root.onkeydown=e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault()
      show(index+(e.key==='ArrowRight'?1:-1))
    }
  }
  show(0)
}
