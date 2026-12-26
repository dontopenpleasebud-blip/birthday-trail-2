import { birthday } from './content.js'
async function start(){
  if(new URLSearchParams(location.search).has('draft')){
    try{
      const {draft,personalise}=await import('./personal.js')
      const data=await draft()
      if(!data) throw new Error('Missing local copy')
      Object.assign(birthday,personalise(birthday,data,true))
    }catch{
      location.replace('personalise.html?missing')
      return
    }
  }
  await import('./story.js?v=ruby4')
}
start()
