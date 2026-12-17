const {JSDOM}=require('jsdom'),fs=require('fs'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(__dirname+'/../docs/'+f,'utf8')
function player(uid){
 const w=new JSDOM(read('index.html'),{url:'https://example.org',pretendToBeVisual:true,runScripts:'outside-only'}).window
 Object.assign(w,{TextDecoder,TextEncoder,fetch})
 for(const f of ['vendor/firebase-app-compat-11.10.0.js','vendor/db.js'])w.eval(read(f))
 w.firebase.initializeApp({projectId:'demo-lost',databaseURL:'https://demo-lost.firebaseio.com',apiKey:'demo',appId:'demo'})
 const db=w.firebase.app().database('https://demo-lost.firebaseio.com')
 db.useEmulator('127.0.0.1',9199,{mockUserToken:{sub:uid,user_id:uid}})
 w.eval(['journey.js','cargo.js'].map(read).join('\n')+'\n'+w.document.querySelector('script:not([src])').textContent+'\n'+['case.js','lobby.js','duel.js'].map(read).join('\n').replace(/https:\/\/lost-and-rich-default-rtdb[^']+/,'https://demo-lost.firebaseio.com')+'\nauth={currentUser:{uid:"'+uid+'"}};save.nick="'+uid+'"')
 const $=id=>w.document.getElementById(id)
 $('duelBtn').click();return $
}
const sleep=n=>new Promise(r=>setTimeout(r,n))
async function test(){
 const a=player('alice'),b=player('bob')
 a('newDuel').click();await sleep(1600)
 console.log(a('phase').textContent,a('network').textContent)
 assert.match(a('phase').textContent,/attente/)
 b('joinCode').value=a('joinCode').value;b('joinDuel').click()
 for(let i=0;i<3;i++){
 await sleep(i===0?5500:21000)
 console.log(i,a('phase').textContent,b('phase').textContent)
 a('duelActions').querySelector('button').click();await sleep(450)
 assert.match(b('auction').textContent,/50/)
 b('duelActions').querySelector('button').click();await sleep(550)
 assert.match(a('auction').textContent,/75/)
 }
 await sleep(14500)
 assert.equal(a('results').textContent.split('\n').length,3)
 assert.equal(a('results').textContent,b('results').textContent.replaceAll(' (toi)',''))
 console.log('OK: live SDK, both players agree on scores')
}
test().then(()=>process.exit(0),e=>{console.error(e);process.exit(1)})
