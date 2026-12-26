import {birthday} from './content.js'
import {draft} from './personal.js'
const $=s=>document.querySelector(s)
let pictures=[],recording=null,working=false,messageTimer,urls=[],edited=false
function create(tag,name,text){
  const node=document.createElement(tag)
  if(name)node.className=name
  if(text)node.textContent=text
  return node
}
function notice(text,wait=4600){
  clearTimeout(messageTimer)
  $('#message').textContent=text
  if(wait)messageTimer=setTimeout(()=>$('#message').textContent='',wait)
}
function change(){
  edited=true
  if(!$('#download').hidden){
    URL.revokeObjectURL($('#download').href)
    $('#download').hidden=true
  }
}
$('#edit').oninput=change
function renderFiles(){
  urls.forEach(url=>URL.revokeObjectURL(url));urls=[]
  const thumb=file=>{const url=URL.createObjectURL(file);urls.push(url);return url}
  const grid=$('#pictures')
  grid.replaceChildren()
  const firstPrint=pictures.find(p=>p.firstPrint)||pictures[1]||pictures[0]
  pictures.forEach((entry,i)=>{
    const item=create('div','item'),field=create('div'),image=create('img')
    image.src=thumb(entry.file);image.alt='Selected photo '+(i+1)
    const caption=create('input')
    caption.setAttribute('aria-label','Caption for photo '+(i+1))
    caption.placeholder='A caption or a hope…';caption.maxLength=150;caption.value=entry.caption
    caption.oninput=()=>entry.caption=caption.value
    field.append(create('strong','',i===0?'Main portrait':'Photo '+(i+1)),caption)
    for(const [key,placeholder,max] of [['printCaption','Print caption',26],['printDate','Print date',22]]){
      const input=create('input')
      input.placeholder=placeholder+' (optional)'
      input.setAttribute('aria-label',placeholder+' for photo '+(i+1))
      input.maxLength=max;input.value=entry[key]||''
      input.oninput=()=>entry[key]=input.value.trim()
      field.append(input)
    }
    const action=(text,fn)=>{
      const btn=create('button','',text);btn.type='button'
      btn.onclick=()=>{
        const keyboard=document.activeElement===btn
        fn();change();renderFiles()
        if(keyboard){
          const next=pictures.includes(entry)?pictures.indexOf(entry):Math.min(i,pictures.length-1)
          const row=grid.children[next]
          const same=row&&Array.from(row.querySelectorAll('button')).find(b=>b.textContent===text)
          ;(same||row?.querySelector('input')||$('#files')).focus()
        }
      }
      field.append(btn)
    }
    if(i!==0)action('Use as portrait',()=>pictures.unshift(...pictures.splice(i,1)))
    action('Remove',()=>pictures.splice(i,1))
    if(entry===firstPrint)field.append(create('strong','print-label','♡ First camera print'))
    else action('Print first',()=>pictures.forEach(pic=>pic.firstPrint=pic===entry))
    if(entry.favourite)action('★ Unpin from orbit',()=>entry.favourite=false)
    else action('☆ Pin to orbit',()=>{
      if(pictures.filter(pic=>pic.favourite).length>=5){
        notice('Unpin one of your five favourites to make room.');return
      }
      entry.favourite=true
    })
    item.append(image,field);grid.append(item)
  })
  $('#files').parentElement.hidden=pictures.length>=10
  $('#count').textContent=pictures.length?pictures.length+' of 10 selected. Only your photos will appear.':'Currently using the fictional sample portraits.'
  $('#player').hidden=$('#remove').hidden=!recording
  $('#player').pause()
  if(recording)$('#player').src=thumb(recording.file)
  else $('#player').removeAttribute('src')
}
async function compress(file){
  if(file.size>30*1024*1024)throw Error('That image is larger than 30 MB.')
  const image=new Image(),src=URL.createObjectURL(file)
  try{
    image.src=src;await image.decode()
    const scale=Math.min(1,1550/Math.max(image.naturalWidth,image.naturalHeight))
    const c=create('canvas');c.width=Math.round(image.naturalWidth*scale);c.height=Math.round(image.naturalHeight*scale)
    const ctx=c.getContext('2d')
    ctx.fillStyle='#fff6ed';ctx.fillRect(0,0,c.width,c.height)
    ctx.drawImage(image,0,0,c.width,c.height)
    const blob=await new Promise(done=>c.toBlob(done,'image/jpeg',.91))
    if(!blob)throw Error('Image conversion failed.')
    return {file:blob,caption:'',ext:'jpg'}
  }finally{URL.revokeObjectURL(src)}
}
function busy(value){working=value;$('#fields').disabled=value}
$('#files').onchange=async e=>{
  const files=[...e.target.files],room=10-pictures.length
  if(!files.length)return
  busy(true)
  let failed=0
  for(const file of files.slice(0,room)){
    notice('Preparing photo '+(pictures.length+1)+' on your device…',0)
    try{pictures.push(await compress(file))}catch{failed++}
  }
  e.target.value=''
  change();renderFiles();busy(false)
  notice(failed?'Some files could not be read. Try a JPG or PNG under 30 MB.':files.length>room?'Only the first '+room+' images fit in this album.':'Photos are ready. Save to keep this draft.')
}
$('#voice').onchange=()=>{
  const file=$('#voice').files[0]
  if(!file)return
  $('#voice').value=''
  const ext=file.name.split('.').pop().toLowerCase()
  if(!['mp3','wav','m4a','ogg','webm'].includes(ext)||file.size>10*1024*1024){
    notice('Choose an MP3, M4A, OGG, WAV or WebM file under 10 MB.');return
  }
  recording={file,ext};change();renderFiles()
}
$('#remove').onclick=()=>{recording=null;change();renderFiles()}
function hydrate(data){
  const config=data?.content||birthday
  $('#year').value=config.birthYear||''
  $('#printDate').value=config.printDate??birthday.printDate
  $('#printCaption').value=config.printCaption??birthday.printCaption
  $('#greeting').value=config.portraitMessage
  $('#letter').value=config.letter.join('\n\n')
  $('#signature').value=config.signature
  for(const key of ['photoReason','cakeReason','wishReason','fiveMessage'])
    $('#'+key).value=config[key]||birthday[key]
  $('#balloonReason').value=config.balloonReason||birthday.balloonReason
  $('#gardenReason').value=config.gardenReason||birthday.gardenReason
  $('#bearNote').value=config.bearNote||birthday.bearNote
  $('#notes').replaceChildren()
  birthday.notes.forEach((note,i)=>{
    const label=create('label','','Note '+(i+1))
    const field=create('textarea')
    field.value=config.notes?.[i]||note
    field.rows=2;field.maxLength=130
    field.id='note-'+i;label.htmlFor=field.id
    $('#notes').append(label,field)
  })
  $('#wishes').replaceChildren()
  config.wishes.forEach((wish,i)=>{
    const label=create('label','','Wish '+(i+1)+' begins with '+('LOVE'[i]))
    const input=create('textarea')
    input.value=wish;input.rows=2;input.maxLength=180;input.required=true
    input.id='wish-'+i;label.htmlFor=input.id
    $('#wishes').append(label,input)
  })
  recording=data?.recording||null;pictures=data?.pictures||[]
  renderFiles();busy(false)
}
$('#edit').addEventListener('invalid',event=>{const d=event.target.closest('details');if(d)d.open=true},true)
function snapshot(){
  const year=$('#year').value.trim()
  if(year&&(!/^\d{4}$/.test(year)||Number(year)<1900||Number(year)>new Date().getFullYear())){
    $('#year').focus();throw Error('Enter a year between 1900 and this year, or leave it blank.')
  }
  const portraitMessage=$('#greeting').value.trim(),letter=$('#letter').value.trim().split(/\n+/g).filter(Boolean),signature=$('#signature').value.trim()
  if(!portraitMessage||!letter.length||!signature)throw Error('Please add your birthday message, letter and sign-off.')
  const wishes=Array.from('LOVE',(initial,i)=>{
    const field=$('#wish-'+i)
    const text=field.value.trim()
    if(text[0]?.toUpperCase()!==initial){
      field.closest('details').open=true;field.focus()
      throw Error('Start wish '+(i+1)+' with '+initial+' so all four balloons spell LOVE.')
    }
    return initial+text.slice(1)
  })
  return {pictures,recording,content:{notes:birthday.notes.map((n,i)=>$('#note-'+i).value.trim()||n),birthYear:year||null,printDate:$('#printDate').value.trim(),printCaption:$('#printCaption').value.trim(),portraitMessage,letter,signature,...Object.fromEntries(['photoReason','cakeReason','wishReason','fiveMessage'].map(key=>[key,$('#'+key).value.trim()||birthday[key]])),balloonReason:$('#balloonReason').value.trim()||birthday.balloonReason,gardenReason:$('#gardenReason').value.trim()||birthday.gardenReason,bearNote:$('#bearNote').value.trim()||birthday.bearNote,wishes}}
}
$('#edit').onsubmit=async e=>{
  e.preventDefault()
  if(working)return
  const offline=e.submitter?.id==='offline',download=offline||e.submitter?.id==='export'
  let data
  try{data=snapshot()}catch(err){notice(err.message);return}
  busy(true)
  try{
    if(download){
      notice('Preparing your private website download…',0)
      const {packageSite}=await import('./gift-zip.js?v=ruby4')
      const file=await packageSite(birthday,data,fetch,offline)
      const a=$('#download')
      if(!a.hidden)URL.revokeObjectURL(a.href)
      a.download=offline?'For '+birthday.name+'.html':'For '+birthday.name+'.zip'
      a.textContent=offline?'Download your offline story':'Download your ZIP'
      a.href=URL.createObjectURL(file);a.hidden=false
      notice(offline?'Ready. Save your offline story and open it in a browser.':'Your ZIP is ready. Tap Download your ZIP to save it.')
      a.scrollIntoView({block:'center'})
      return
    }
    await draft('put',data)
    edited=false
    if(e.submitter?.id!=='save'){location.assign('./?draft=1');return}
    notice('Saved on this device. Your online story is unchanged.')
  }catch{
    notice(download?'Couldn’t create the download. Check your connection and try again.':'Storage unavailable. You can still download your website ZIP.')
  }finally{busy(false)}
}
$('#clear').onclick=async()=>{
  if(!confirm('Remove your saved draft and unsaved edits from this browser?'))return
  try{await draft('delete');change();hydrate(null);edited=false;notice('Draft cleared. The sample story is back.')}
  catch{notice('Couldn’t clear this browser’s storage.')}
}
window.addEventListener('beforeunload',e=>{if(edited){e.preventDefault();e.returnValue=''}})
async function boot(){
  try{
    const data=await draft()
    hydrate(data)
    if(!data&&location.search.includes('missing'))notice('This preview belongs to a different browser. Choose photos here to create a new one.')
  }catch{
    hydrate(null)
    notice('Browser storage is unavailable. You can still personalise and download a ZIP.',8000)
  }
}
boot()
