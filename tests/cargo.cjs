const {JSDOM}=require('jsdom'),fs=require('fs'),assert=require('node:assert')
const read=f=>fs.readFileSync(__dirname+'/../docs/'+f,'utf8')
const w=new JSDOM(read('index.html'),{url:'https://example.org',pretendToBeVisual:true,runScripts:'outside-only'}).window
let tick,timeout
w.matchMedia=()=>({matches:false})
w.setTimeout=f=>timeout=f
w.setInterval=f=>tick=f
w.HTMLDialogElement.prototype.showModal=function(){}
w.HTMLDialogElement.prototype.close=function(){}
const $=id=>w.document.getElementById(id),click=id=>$(id).click()
const saved=()=>JSON.parse(w.localStorage.lostRich)
w.eval(read('journey.js')+'\n'+read('cargo.js')+'\n'+w.document.querySelector('script:not([src])').textContent+'\n'+read('case.js')+'\n'+read('lobby.js')+'\nwindow.pack=pack;window.pick=a=>cargo=a.map(i=>items[i]);')
const found=new Set(),sizes=new Set()
for(let i=0;i<10000;i++){
 const a=w.pack(false);assert(a.length>=2&&a.length<=8);assert.equal(new Set(a).size,a.length)
 sizes.add(a.length);a.forEach(t=>found.add(t[1]))
}
assert.equal(sizes.size,7);assert.equal(found.size,30)
click('play');click('alt');assert($('info').textContent.includes('3 objets'))
click('action');for(let i=0;i<9;i++)tick()
click('action');for(let i=0;i<3;i++)tick()
click('action');assert.equal(saved().cash,1340)
click('alt');assert.equal($('grid').querySelectorAll('img').length,3)
click('close');click('back');click('album');assert.equal($('grid').children.length,30);click('close')
for(let i=0;i<3;i++){
 click('play');w.pick([0,8]);click('action');click('alt');click('alt')
 timeout();timeout()
 assert.equal($('price').textContent,'Total 24 $');click('back')
}
assert.equal(saved().cash,1440);assert.equal(saved().seen.length,3)
console.log('OK: 10000 packs, first sale, skip, album, 3 predictions and bonus')
click("passport");click("take");const received=saved().cash;assert(received>=1540);click("take");assert.equal(saved().cash,received);click("close")
click("themes");$("travel").querySelector("[data-choice='6']")?.click();click("play");assert($("alt").disabled)
w.close()
