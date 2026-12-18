import {readFileSync} from 'node:fs'
import {assets} from '../src/assets.js'
import {portable} from '../src/portable.js'
import {birthday} from '../dist/content.js'
const files=Object.fromEntries(assets.map(path=>[path,readFileSync('dist/'+path)]))
const page=portable(files,birthday)
process.stdout.write(Buffer.from(await page.arrayBuffer()))
