const assert=require('node:assert/strict')
const base='http://127.0.0.1:9199/',ns='?ns=demo-lost'
const delay=n=>new Promise(r=>setTimeout(r,n))
const room='duelsV1/ABCDEF23/'
const tok=id=>['{"alg":"none","typ":"JWT"}',JSON.stringify({sub:id,user_id:id,iat:Math.floor(Date.now()/1000),aud:'demo-lost',iss:'https://securetoken.google.com/demo-lost',exp:Math.floor(Date.now()/1000)+3600,firebase:{sign_in_provider:'anonymous'}})].map(v=>Buffer.from(v).toString('base64url')).join('.')+'.'
async function call(id,path,body,ok=true){
 const url=base+path+'.json'+ns+(id?'&auth='+tok(id):'')
 const res=await fetch(url,{method:body===undefined?'GET':'PUT',headers:id?{}:{Authorization:'Bearer owner'},body:JSON.stringify(body)})
 const val=await res.json()
 assert.equal(res.ok,ok,JSON.stringify({id,path,val}));return val
}
async function test(){
 await call(null,'.settings/rules',require('../firebase/database.rules.json'))
 await call(null,room.slice(0,-1),null)
 const seat=id=>({id,nick:id,at:{'.sv':'timestamp'},roll:[101,203,550]})
 await call('alice',room+'a',seat('alice'))
 await call('alice',room+'b',seat('alice'),false)
 await call('bob',room+'b',seat('bob'))
 await call('eve',room+'b',seat('eve'),false)
 await call('bob',room+'a/nick')
 await call('alice',room+'b/roll/0',undefined,false)
 await call('bob',room+'a/roll/0',undefined,false)
 await call('eve',room+'b/nick',undefined,false)
 await call('eve',room+'bids',undefined,false)
 const bid=(id,price,ok)=>call(id,room+'bids/0',{price,id},ok)
 await bid('alice',50,false)
 await delay(4100)
 await bid('eve',50,false)
 await bid('bob',475,false)
 const race=await Promise.allSettled([bid('bob',50),bid('alice',50)])
 assert.equal(race.filter(v=>v.status==='fulfilled').length,1)
 const lead=(await call('alice',room+'bids/0')).id,other=lead==='alice'?'bob':'alice'
 await bid(lead,75,false);await bid(other,75)
 await call('alice',room+'b/roll/0',99,false)
 await delay(14100)
 await bid(lead,100,false)
 assert.equal(await call('bob',room+'a/roll/0'),101)
 await call('bob',room+'a/roll/1',undefined,false)
 console.log('OK: private rolls, simultaneous bids, time limits, membership')
}
test()
