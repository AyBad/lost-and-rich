const tiers=['Commun','Peu commun','Rare','Épique','Légendaire','Mythique']
const hues=['#e7edf5','#60ff96','#51caff','#d481ff','#ffb443','#ff546b']
const items=[
 ['🧦','Chaussettes',15,0],['🧢','Casquette',65,1],['👟','Baskets',130,2],
 ['📷','Appareil photo',180,2],['🎧','Casque studio',240,2],['⌚','Montre vintage',310,3],
 ['💍','Bague en or',560,3],['💎','Diamant légendaire',1500,4],['☕','Mug marin',9,0],
 ['🕶️','Lunettes de soleil',74,1],['📕','Carnet de voyage',18,0],['🏀','Ballon de basket',35,0],
 ['🔦','Lampe de poche',21,0],['🏷️','Porte-clés DXB',6,0],['🌹','Parfum Rose',84,1],
 ['📱','Smartphone',390,3],['💿','Vinyle original',56,1],['🎤','Micro de scène',127,2],
 ['🔭','Jumelles',98,1],['🎮','Console portable',235,2],['🎸','Guitare acoustique',292,3],
 ['🏺','Amphore cobalt',1220,4],['🏆','Coupe des champions',880,4],['🕰️','Montre à gousset',475,3],
 ['🪙','Lingot 999,9',2300,4],['📿','Collier de perles',694,3],['👑','Diadème rubis',3100,4],
 ['⏳','Sablier ancien',187,2],['🔮','Orbe impérial',8900,5],['👑','Couronne du désert',12500,5]
]
let cargo=[],scanned=false
function pack(first){
 if(first)return [items[13],items[9],items[5]]
 const count=2+Math.floor(Math.random()**2*7),pool=items.slice(),out=[]
 const weights=themes[theme][5]
 if(theme>0&&theme<6&&Math.random()<.72){
 const ids=themes[theme][4],pick=items[ids[Math.floor(Math.random()*ids.length)]]
 pool.splice(pool.indexOf(pick),1);out.push(pick)
 }
 while(out.length<count){
 const choices=weights.map((w,i)=>pool.some(o=>o[3]===i)?w:0)
 let roll=Math.random()*choices.reduce((a,b)=>a+b)
 const tier=choices.findIndex(w=>(roll-=w)<0)
 const options=pool.filter(o=>o[3]===tier)
 const pick=options[Math.floor(Math.random()*options.length)]
 out.push(pick);pool.splice(pool.indexOf(pick),1)
 }
 return out.sort((a,b)=>a[3]-b[3]||a[2]-b[2])
}
function scan(){
 if(theme===6||scanned)return
 scanned=true
 if(journey().hints){
 journey().hints--;persist()
 el('info').textContent='Expert · '+cargo.length+' objets · Revente '+cargo.reduce((v,o)=>v+o[2],0)+' $'
 return
 }
 const signals=cargo.map(o=>o[3]>=3?'★':o[3]===2?'◆':'●')
 el('info').textContent=signals.join(' ')+'  ·  '+cargo.length+' objets · '+(signals.includes('★')?'Fort signal de valeur':signals.includes('◆')?'Signal moyen':'Signal faible')
}
function showCargo(guess,won){
 const total=cargo.reduce((sum,o)=>sum+o[2],0),extra=won&&(secret||journey().pocket)?75:0
 const net=total+extra-price
 let report='',cursor=0,running=0,waiting,countAnim,finished=false
 // Commit the entire result once. Animation callbacks only affect presentation.
 save.played=true
 if(won){
 save.cash+=net;save.wins++
 for(const [,name] of cargo)if(!save.seen.includes(name))save.seen.push(name)
 report=(net>=0?'Bénéfice +':'Perte ')+net+' $'+(extra?' · Poche +75 $':'')
 if(save.cash<75){save.cash+=250;report+=' · Aide +250 $'}
 }else{
 const correct=guess===(total>price)
 if(correct)save.flair=(save.flair||0)+1
 const bonus=save.flair===3
 if(bonus){save.cash+=100;save.flair=0}
 report=bonus?'Défi réussi ! +100 $':(correct?'Bien vu ! ':'Raté ! ')+'Flair '+(save.flair||0)+'/3'
 }
 const xpNote=award(won,guess===(total>price),net,scanned)
 persist()
 const automatic=!matchMedia('(prefers-reduced-motion: reduce)').matches
 function counter(a,b){
 cancelAnimationFrame(countAnim)
 const begin=performance.now()
 function update(t){
 const f=automatic?Math.min(1,Math.max(0,(t-begin)/470)):1
 el('price').textContent='Total '+Math.round(b-(b-a)*(1-f)**3)+' $'
 if(f<1)countAnim=requestAnimationFrame(update)
 }
 update(begin)
 }
 function summary(){
 openPanel('grid','Bilan de la valise','Revente '+total+' $ · Mise '+price+' $'+(extra?' · Bonus +75 $':'')+' · '+report)
 el('grid').innerHTML=cargo.map(([icon,name,value,t])=>'<div>'+thumbnail(name)+name+'<small style="color:'+hues[t]+'">'+tiers[t]+'</small><b>'+value+' $</b></div>').join('')
 }
 function end(skip){
 if(finished)return
 finished=true;clearTimeout(waiting);cancelAnimationFrame(countAnim)
 paint()
 el('info').textContent=report+' · Mise '+price+' $ · '+xpNote
 el('clock').textContent=won?'Vendu':'Rival'
 el('price').textContent='Total '+total+' $'
 el('back').hidden=false
 buttons('Valise suivante',round,'Détails',summary)
 if(skip)summary()
 }
 function next(){
 clearTimeout(waiting)
 if(finished)return
 if(cursor===cargo.length)return end(false)
 item=cargo[cursor++]
 const [icon,name,value,tier]=item
 el('loot').hidden=true
 el('info').textContent='Découverte en cours…'
 el('clock').textContent=cursor+' / '+cargo.length
 counter(running,running)
 buttons('Ouverture…',null);el('action').disabled=true
 el('spin').hidden=true;el('tag').hidden=true
 tone(330+60*tier)
 function shown(){
 tone(640+115*tier)
 el('loot').hidden=false
 el('loot').innerHTML=(model?'':'<span>'+icon+'</span>')+name+'<b>'+value+' $</b><small style="color:'+hues[tier]+'">'+tiers[tier]+'</small>'
 el('info').textContent=cursor+' sur '+cargo.length+' · '+(won?'Ta valise':'Valise du rival')
 counter(running,running+=value)
 if(cursor===cargo.length){
 if(automatic)waiting=setTimeout(()=>end(false),500)
 else end(false)
 return
 }
 buttons('Objet suivant',next,'Bilan',()=>end(true))
 if(automatic)waiting=setTimeout(next,1350)
 }
 if(model)model.open(shown,cursor>1)
 else shown()
 }
 next()
}
function thumbnail(name){
 return '<img loading="lazy" alt="" src="album/'+items.findIndex(o=>o[1]===name)+'.jpg">'
}
