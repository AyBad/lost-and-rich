const assert=require('node:assert/strict'),vm=require('vm'),fs=require('fs')
const code=['journey','cargo'].map(n=>fs.readFileSync(__dirname+'/../docs/'+n+'.js','utf8')).join('\n')
vm.runInNewContext(code+`
const save={cash:1000,seen:['Montre vintage'],wins:1}
let day=20100
today=()=>day
let writes=0
function persist(){writes++}
const p=journey()
assert.equal(claim(),100)
assert.equal(claim(),0)
day+=5
assert.equal(journey().visits,2)
assert.equal(journey(day-1).visits,2)
for(let i=0;i<5;i++){day++;journey()}
assert.equal(p.visits,7)
assert.equal(claim(),150)
assert.equal(claim(),0)
assert(p.badge&&p.vip&&p.hints===1&&p.ticket===1&&p.pocket===1)
plan();assert.equal(theme,2)
award(false,false,0,false);assert.equal(p.ticket,0);assert.equal(p.pocket,1)
plan();award(true,false,200,true);assert.equal(p.pocket,0)
const bank=p.bank
award(true,false,200,true)
assert(p.bank>=bank+75)
const amount=p.bank
day++;journey()
assert.equal(claim(),amount+100)
assert.equal(claim(),0)
assert.deepEqual(save.seen,['Montre vintage'])
for(theme=0;theme<=6;theme++){
 let matches=0
 for(let i=0;i<500;i++){
 const a=pack(false)
 assert.equal(a.length,new Set(a).size)
 if(a.some(o=>themes[theme][4].includes(items.indexOf(o))))matches++
 }
 if(theme>0&&theme<6)assert(matches>300)
}
console.log('OK: 8 visits, missed days, repeat claims, inventory, missions and 7 themes')
`,{assert,console})
