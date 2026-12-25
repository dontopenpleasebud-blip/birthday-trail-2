import {writeFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
writeFileSync('Birthday-offline.html',execFileSync(process.execPath,['studio/portable.mjs'],{maxBuffer:512*1024*1024}))
console.log('Saved Birthday-offline.html')
