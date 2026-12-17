'use strict'
const duelDB='https://lost-and-rich-default-rtdb.europe-west1.firebasedatabase.app'
const roundLength=22000,windowLength=14000
let currentDuel=null
function drawLot(a,b){
 const index=(a+b)%1000000
 return [items[index%6===0?13:8],items[[0,1,2,3,4,5,9,10,11,12,14,15,16,17,18,19,20,23][Math.floor(index/6)%18]]]
}
function valueOfLot(lot){return lot.reduce((s,o)=>s+o[2],0)}
function standings(d){
 const scores=[0,0]
 for(const r of d.history)if(r&&r.winner>=0)scores[r.winner]+=valueOfLot(r.lot)-r.price
 return scores
}
function line(id,message){el(id).textContent=message}
function controls(...options){
 el('duelActions').replaceChildren()
 for(const [text,fn] of options){
 const b=document.createElement('button')
 b.textContent=text;b.disabled=!fn;b.onclick=fn
 el('duelActions').append(b)
 }
}
function score(d,lead=-1){
 standings(d).forEach((v,i)=>{
 line('seat'+i,d.names[i]+'\n'+(v>0?'+':'')+v+' $')
 el('seat'+i).classList.toggle('lead',i===lead)
 })
}
function closeSession(){
 const d=currentDuel;currentDuel=null
 if(d){clearInterval(d.timer);for(const stop of d.stop)stop()}
 for(const id of ['match','phase','auction','duelHint','results','network'])line(id,'')
 el('boarding').hidden=false;el('arena').hidden=true
 el('parcel').hidden=false
 controls()
}
function session(){
 closeSession()
 const d=currentDuel={names:['Joueur 1','Joueur 2'],history:[],stop:[]}
 el('boarding').hidden=true;el('arena').hidden=false
 score(d);return d
}
function reportDuel(d){
 const s=standings(d),lead=s[0]===s[1]?-1:Number(s[1]>s[0])
 score(d,lead)
 line('phase',lead===-1?'Égalité !':d.names[lead]+' gagne !')
 line('auction','Classement final · bénéfice sur trois lots')
 line('duelHint','')
 el('parcel').hidden=true
 line('results',d.history.map((r,i)=>'Lot '+(i+1)+' · '+(r.winner<0?'Invendu':d.names[r.winner]+' · '+valueOfLot(r.lot)+' − '+r.price+' $')).join('\n'))
 controls(['Autre duel',closeSession])
}
function result(d,i){
 const r=d.history[i],total=valueOfLot(r.lot)
 score(d,r.winner)
 el('parcel').src='album/'+items.indexOf(r.lot[1])+'.jpg'
 line('auction',r.lot.map(o=>o[1]).join(' + ')+' · '+total+' $')
 line('duelHint',r.winner<0?'Invendu · aucun point':d.names[r.winner]+' · Mise '+r.price+' $ · Résultat '+(total-r.price)+' $')
}
function localDuel(){
 const d=session()
 function next(){
 const i=d.history.length
 if(i===3)return reportDuel(d)
 const lot=drawLot(Math.floor(Math.random()*1e6),0),offers=[]
 line('match','SUR CET APPAREIL · '+(i+1)+' / 3')
 el('parcel').src='routes/'+(i+1)+'.jpg';score(d)
 function pass(){
 const j=offers.length
 line('phase','À '+d.names[j]+' de jouer')
 line('auction','Passe le téléphone. Chacun fait une offre secrète.')
 line('duelHint','En cas d’égalité, la valise reste invendue.')
 controls(['Voir l’indice',()=>{
 line('auction','Deux objets · '+(valueOfLot(lot)>175?'Signal fort':'Signal faible'))
 const select=document.createElement('select')
 select.setAttribute('aria-label','Offre secrète')
 for(let n=0;n<=500;n+=25)if(n!==25)select.add(new Option(n?n+' $':'Passer',n))
 controls(['Valider',()=>{
 offers.push(Number(select.value))
 if(!j)return pass()
 const winner=offers[0]===offers[1]?-1:Number(offers[1]>offers[0])
 d.history.push({winner,lot,price:Math.max(...offers)})
 line('phase',offers.join(' $ contre ')+' $')
 result(d,i);controls([[ 'Manche suivante','Manche suivante','Classement'][i],next])
 }])
 el('duelActions').prepend(select)
 }])
 }
 pass()
 }
 next()
}
el('duelBtn').onclick=()=>{
 active=true;el('home').hidden=true;el('duel').hidden=false
 try{el('joinCode').value=localStorage.getItem('room:'+auth.currentUser.uid)||''}catch{}
}
el('exitDuel').onclick=()=>{closeSession();el('duel').hidden=true;home();selectProfile(auth?.currentUser)}
el('localDuel').onclick=localDuel
function randomInt(){return crypto.getRandomValues(new Uint32Array(1))[0]}
function invite(){return Array.from({length:8},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[randomInt()%32]).join('')}
function failure(){
 closeSession()
 line('network','Salle inaccessible. Vérifie le code, la connexion et les règles Firebase. Le mode sur cet appareil reste disponible.')
}
async function live(create){
 const user=auth?.currentUser
 if(!user)return line('network','Ouvre Mon compte pour te connecter ou activer un profil anonyme.')
 const code=create?invite():el('joinCode').value.trim().toUpperCase()
 if(!/^[A-Z2-9]{8}$/.test(code))return line('network','Entre le code de huit caractères.')
 const d=session(),uid=user.uid
 const valid=()=>currentDuel===d
 line('match','CODE · '+code);line('phase','Connexion…')
 const slow=setTimeout(()=>{if(valid()&&el('phase').textContent==='Connexion…')line('auction','Serveur indisponible. Reviens au menu pour jouer sur cet appareil.')},7000);d.stop.push(()=>clearTimeout(slow))
 controls(['Retour',closeSession])
 let offset=0,connected=false,clockReady=false
 const now=()=>Date.now()+offset
 function listen(ref,fn){
 const handler=s=>{if(valid())fn(s.val())}
 ref.on('value',handler,()=>{if(valid())failure()})
 d.stop.push(()=>ref.off('value',handler))
 }
 try{
 const db=firebase.app().database(duelDB),room=db.ref('duelsV1/'+code)
 const ref=p=>room.child(p)
 const read=async p=>(await ref(p).once('value')).val()
 listen(db.ref('.info/serverTimeOffset'),v=>{offset=v||0;clockReady=true})
 listen(db.ref('.info/connected'),v=>{connected=v})
 const data={id:uid,nick:(save.nick||'Voyageur').slice(0,20),at:firebase.database.ServerValue.TIMESTAMP,roll:[randomInt()%1000000,randomInt()%1000000,randomInt()%1000000]}
 const a=await read('a/at')
 if(!valid())return
 if(create){
 if(a!==null)return failure()
 await ref('a').set(data)
 }else{
 if(!a)return failure()
 const b=await read('b/at')
 if(!valid())return
 if(!b){
 // A host can reopen their own waiting room.
 let host=false
 try{host=await read('a/id')===uid}catch{}
 if(!valid())return
 if(!host)await ref('b').set(data)
 }
 }
 if(!valid())return
 try{localStorage.setItem('room:'+uid,code)}catch{}
 el('joinCode').value=code
 const born=await read('a/at')
 if(!valid())return
 let joined=false
 line('phase','En attente du rival')
 line('auction','Partage le code '+code+' avec ton adversaire.')
 listen(ref('b/at'),async b=>{
 if(!b||joined)return
 joined=true
 try{
 const values=await Promise.all(['a/id','b/id','a/nick','b/nick'].map(read))
 if(!valid())return
 const ids=values.slice(0,2)
 d.names=values.slice(2).map((s,i)=>s+(ids[i]===uid?' (toi)':''))
 match(d,ref,read,ids,uid,b+4000,now,()=>connected&&clockReady)
 }catch{if(valid())failure()}
 })
 const expiry=setInterval(()=>{
 if(!valid()||joined)return clearInterval(expiry)
 if(now()>born+300000){clearInterval(expiry);line('phase','Invitation expirée');line('auction','Crée une nouvelle salle.')}
 },1000)
 d.stop.push(()=>clearInterval(expiry))
 }catch{if(valid())failure()}
}
function match(d,ref,read,ids,uid,start,now,online){
 let bids={},sent=false,last='',fetching=false,retry=0
 const valid=()=>currentDuel===d
 const liveBids=ref('bids')
 function render(){
 if(!valid())return
 const t=now()
 if(!online()){
 last='';line('phase','Reconnexion…');controls(['Retour',closeSession]);return
 }
 const i=d.history.length
 if(i===3){clearInterval(d.timer);last='done';return reportDuel(d)}
 const begin=start+i*roundLength,end=begin+windowLength
 if(t>=end){
 if(fetching||t<retry)return
 fetching=true;controls();line('phase','Vérification du lot…')
 Promise.all([read('a/roll/'+i),read('b/roll/'+i),read('bids/'+i)]).then(([a,b,bid])=>{
 if(!valid())return
 d.history.push({lot:drawLot(a,b),price:bid?.price||0,winner:ids.indexOf(bid?.id)})
 last='';fetching=false;render()
 }).catch(()=>{fetching=false;retry=now()+1200})
 return
 }
 const waiting=t<begin,remain=Math.ceil(((waiting?begin:end)-t)/1000)
 line('phase',(waiting?'Départ dans ':'Manche '+(i+1)+'/3 · ')+remain+' s')
 const bid=bids[i],leader=ids.indexOf(bid?.id),offer=bid?bid.price+25:50
 const stamp=[i,waiting,offer,sent].join('/')
 if(last===stamp)return
 last=stamp
 if(waiting){
 if(i)result(d,i-1);else{score(d);line('auction','Deux objets par valise · Mise initiale 50 $');line('duelHint','Les enchères durent 14 secondes.')}
 controls();return
 }
 score(d,leader)
 el('parcel').src='routes/'+(i+1)+'.jpg'
 line('auction',bid?d.names[leader]+' mène à '+bid.price+' $':'Première offre · 50 $')
 line('duelHint','Plafond 500 $ · Une mise acceptée engage le joueur.')
 const mine=bid?.id===uid
 controls([sent?'Validation…':mine?'Tu mènes':offer>500?'Plafond atteint':'Miser '+offer+' $',sent||mine||offer>500?null:async()=>{
 if(!valid()||now()>=end||!online())return
 sent=true;render()
 try{await ref('bids/'+i).set({id:uid,price:offer})}
 catch{if(valid())line('duelHint','Mise refusée. Vérifie le dernier prix.')}
 finally{sent=false;last='';render()}
 }])
 }
 const listener=s=>{bids=s.val()||{};render()}
 liveBids.on('value',listener,()=>{if(valid())failure()})
 d.stop.push(()=>liveBids.off('value',listener))
 d.timer=setInterval(render,200);render()
}
el('newDuel').onclick=()=>live(true)
el('joinDuel').onclick=()=>live(false)
