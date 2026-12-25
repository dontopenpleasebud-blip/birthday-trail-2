// Local-only album. Personal content never goes into a request or an address.
const name = 'birthday-album-v1'
export async function draft(action = 'get', value) {
  return new Promise((resolve, reject) => {
    const db = indexedDB.open(name, 1)
    db.onupgradeneeded = () => db.result.createObjectStore('draft')
    db.onerror = () => reject(db.error)
    db.onsuccess = () => {
      const connection = db.result
      const tx = connection.transaction('draft', action === 'get' ? 'readonly' : 'readwrite')
      const shelf = tx.objectStore('draft')
      const req = action === 'put' ? shelf.put(value, 'mine') :
        action === 'delete' ? shelf.delete('mine') : shelf.get('mine')
      tx.oncomplete = () => {connection.close();resolve(req.result)}
      tx.onabort = () => {connection.close();reject(tx.error)}
    }
  })
}
export function personalise(defaults, data, preview) {
  const result = {...defaults, ...data.content}
  if (data.pictures?.length) result.photos = data.pictures.map(({file,caption,ext,printDate,printCaption},i) => [
    preview ? URL.createObjectURL(file) : 'memory-'+(i+1)+'.'+ext,
    caption || 'One of my favourite pictures of you.',printDate||'',printCaption||''
  ])
  if(data.pictures?.length){
    result.favourites=data.pictures.flatMap((pic,i)=>pic.favourite?[i+1]:[]).slice(0,5)
    const index=data.pictures.findIndex(p=>p.firstPrint)
    result.printPhoto=index<0?Math.min(2,data.pictures.length):index+1
  }
  if (data.recording) result.voiceNote = preview ? URL.createObjectURL(data.recording.file) : 'audio/message.'+data.recording.ext
  return result
}
