import fs from 'fs'
import {STUDIJI_2025 as S} from './old.mjs'
const az=JSON.parse(fs.readFileSync('azvo.json')).map((r,i)=>({...r,i,grad:r.st.match(/, ([^,]+)$/)?.[1]||'',ime:r.st.replace(/, [^,]+$/,'')}))
const tok=s=>new Set(s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(w=>w.length>2&&!['smjer','smjerovi','strucni','studij','jednopredmetni','jeziku'].includes(w)).map(w=>w.slice(0,6)))
const sim=(a,b)=>{const x=tok(a),y=tok(b);let n=0;x.forEach(w=>y.has(w)&&n++);return n/Math.max(1,Math.min(x.size,y.size))*.7+n/Math.max(1,Math.max(x.size,y.size))*.3}
const out=[],un=[]
const izuzmi=r=>/izvan RH|izvanredni|prije 2010|Ukrajin/.test(r.ime)
for(const s of S){const c=az.filter(r=>!izuzmi(r)).map(r=>({r,n:sim(s.studij+'',r.ime),f:sim(s.fakultet,r.izv),d:Math.abs(r.prag-s.prag),g:r.grad===s.grad}))
 const ok=c.filter(x=>x.n>=.5&&x.d<=.6).sort((a,b)=>(b.g-a.g)||b.n+b.f-a.n-a.f)
 if(ok.length&&(ok[0].g||ok[0].f>0)) out.push({s,r:ok[0].r,g:ok[0].g}); else {const b=c.filter(x=>x.n>=.6&&x.g).sort((a,b)=>b.n+b.f-a.n-a.f).slice(0,3);un.push(`${s.studij} | ${s.fakultet} | ${s.grad} ${s.prag} => ${b.map(x=>x.r.ime.slice(0,60)+' ['+x.r.izv.slice(0,28)+'] '+x.r.prag).join(' ;; ')}`)}}
fs.writeFileSync('match.json',JSON.stringify(out)); console.log('potvrdeno',out.length,'drugi grad',out.filter(o=>!o.g).map(o=>o.s.studij+'/'+o.s.grad+'->'+o.r.grad+' '+o.r.ime.slice(0,40)).join('; ')); console.log('ne',un.length+'\n'+un.join('\n'))
