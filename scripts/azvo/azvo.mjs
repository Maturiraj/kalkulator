import fs from 'fs'
import {STUDIJI_2025 as S} from './old.mjs'
const lines=fs.readFileSync('web/p25.txt','utf8').replace(/\f/g,'').split('\n').filter(l=>l.trim())
const az=[],bad=[]
for(const l of lines){const c=l.trim().split(/ {2,}/); if(c.length===4&&/^\d+(,\d+)?$/.test(c[3])) az.push({nos:c[0],izv:c[1],st:c[2],prag:+(+c[3].replace(',','.')).toFixed(1)}); else bad.push(l)}
fs.writeFileSync('azvo.json',JSON.stringify(az)); console.log(lines.length,az.length,'bad',bad.length); console.log(bad.map(l=>l.replace(/ {2,}/g,' | ').slice(0,260)).join('\n'))
