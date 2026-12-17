const {JSDOM}=require('jsdom'),fs=require('fs'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(__dirname+'/../docs/'+f,'utf8')
const w=new JSDOM(read('index.html'),{url:'https://example.org',pretendToBeVisual:true,runScripts:'outside-only'}).window
w.eval(['journey.js','cargo.js'].map(read).join('\n')+'\n'+w.document.querySelector('script:not([src])').textContent+'\n'+['case.js','lobby.js','duel.js'].map(read).join('\n'))
const $=id=>w.document.getElementById(id)
const go=()=>$('duelActions').querySelector('button').click()
$('duelBtn').click();$('localDuel').click()
for(let i=0;i<3;i++){
 for(const amount of ['50','75']){
 go();$('duelActions').querySelector('select').value=amount;go()
 }
 assert.match($('duelHint').textContent,/Joueur 2/)
 go()
}
assert.equal($('results').textContent.split('\n').length,3)
$('exitDuel').click();assert.equal($('home').hidden,false)
assert.match($('wallet').textContent,/1000/)
w.close()
console.log('OK: 3 local rounds, standings, unchanged solo wallet')
