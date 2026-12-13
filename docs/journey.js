// Solo rewards use the local calendar. No competitive balance is stored here.
const themes=[
 ['Escale classique','DXB',0xde430e,0xff6825,[],[500,250,150,70,28,2],'Tous les objets'],
 ['Musicien','JAZ',0x771335,0xd64667,[16,17,20,4],[430,260,205,85,19,1],'Vinyles, micros et instruments'],
 ['Milliardaire','VIP',0x0b172a,0xd9a247,[5,6,7,23,24,25,26],[510,210,110,110,56,4],'Or, montres et bijoux'],
 ['Gamer','PIX',0x34249b,0x24dada,[4,15,19],[410,240,240,90,19,1],'Consoles, casques et téléphones'],
 ['Explorateur','EXP',0x28543e,0x98b362,[10,12,18,21,27],[470,260,160,63,45,2],'Jumelles, amphores et sabliers'],
 ['Vintage','RET',0x7d3816,0xc48949,[3,10,16,23,27],[440,290,155,90,23,2],'Photos, vinyles et montres anciennes'],
 ['Mystère','???',0x250d42,0xba51ff,[],[540,180,120,105,47,8],'Scanner bloqué · trésors plus fréquents']
]
let theme=0,bonusTrip=false
const rewards=['100 $','Badge DXB','Indice expert','150 $','Avatar VIP','Billet VIP','Double fond']
const tasks=[
 ['Termine 3 enchères',3,75],['Gagne une valise',1,60],['Réussis 2 prédictions',2,90],
 ['Joue 2 thèmes différents',2,80],['Réalise un bénéfice',1,65],['Utilise le scanner sur 2 lots',2,55]
]
function today(d=new Date()){return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000}
function journey(day=today()){
 const p=save.trip??={xp:0,visits:0,bank:0,gifts:[],choice:-1,rounds:0}
 if(p.day==null||day>p.day){
 p.day=day;p.visits++
 p.gifts.push((p.visits-1)%7)
 p.counts=[0,0,0,0,0,0];p.played=[]
 p.jobs=[0,1+day%2,3+day%3]
 }
 return p
}
function plan(){
 const p=journey()
 bonusTrip=!!p.ticket
 theme=bonusTrip?2:p.choice<0?(p.rounds===0?0:1+(p.rounds-1)%6):p.choice
}
function level(p){return 1+Math.floor(p.xp/100)}
function award(won,correct,net,scanned){
 const p=journey(),before=level(p)
 if(!p.played.includes(theme))p.played.push(theme)
 p.rounds++
 if(bonusTrip)p.ticket--
 if(won&&p.pocket)p.pocket--
 const gains=[1,+won,+correct,0,+(won&&net>0),+scanned]
 let xp=10+(won?15:correct?10:0),completed=0
 for(const i of p.jobs){
 const goal=tasks[i][1],old=p.counts[i]
 p.counts[i]=Math.min(goal,i===3?p.played.length:old+gains[i])
 if(old<goal&&p.counts[i]===goal){xp+=20;p.bank+=tasks[i][2];completed++}
 }
 p.xp+=xp
 if(level(p)>before)p.bank+=100
 return '+'+xp+' XP'+(level(p)>before?' · Niveau '+level(p)+' !':'')+(completed?' · Mission ✓':'')
}
function claim(){
 const p=journey()
 let amount=p.bank;p.bank=0
 for(const gift of p.gifts){
 if(gift===0)amount+=100
 if(gift===1)p.badge=true
 if(gift===2)p.hints=(p.hints||0)+1
 if(gift===3)amount+=150
 if(gift===4)p.vip=true
 if(gift===5)p.ticket=(p.ticket||0)+1
 if(gift===6)p.pocket=(p.pocket||0)+1
 }
 p.gifts=[];save.cash+=amount;persist()
 return amount
}
function displayTrip(){
 const p=journey()
 el('passport').innerHTML='✈　Niv. '+level(p)+'　·　'+p.xp%100+'/100 XP'+(p.gifts.length||p.bank?'　🎁':'')+'<progress max="100" value="'+p.xp%100+'"></progress>'
 el('themes').textContent=p.ticket?'Billet VIP ✦':p.choice<0?'Valises　›':themes[p.choice][0]+' ›'
 const vip=el('avatar').querySelector('[data-vip]')
 if(vip)vip.remove()
 if(p.vip)el('avatar').insertAdjacentHTML('beforeend','<option data-vip>👑 VIP</option>')
 if(p.badge)el('profile').textContent+=' ✈'
}
function passport(){
 const p=journey(),stamp=(p.visits-1)%7
 p.notified=p.day;persist()
 openPanel('travel','Mon passeport','')
 el('travel').innerHTML='<b>Page '+Math.ceil(p.visits/7)+'　·　Niveau '+level(p)+'</b><small>100 XP par niveau · 100 $ à récupérer par niveau</small><div class="stamps">'+rewards.map((r,i)=>'<div class="'+(i<=stamp?'done':'')+'">'+(i<=stamp?'✓ ':'')+'J'+(i+1)+'<br>'+r+'</div>').join('')+'</div><small>Un tampon par jour de visite. Tu gardes tes tampons si tu manques un jour.</small><b>Missions du jour</b>'+p.jobs.map(i=>'<div class="job">'+tasks[i][0]+'<b>'+p.counts[i]+'/'+tasks[i][1]+' · '+tasks[i][2]+' $</b></div>').join('')+'<small>+20 XP par mission · Renouvellement à minuit</small><p id="receipt"></p><button id="take">Tout récupérer</button>'
 const list=p.gifts.map(i=>rewards[i])
 if(p.bank)list.push(p.bank+' $')
 el('receipt').textContent=list.length?list.join(' · '):'Tous les gains disponibles ont été récupérés.'
 el('take').hidden=!list.length
 el('take').onclick=()=>{
 el('take').disabled=true;claim();home();el('receipt').textContent='Reçu ✓ '+list.join(' · ');el('take').hidden=true
 }
}
function choose(){
 const p=journey()
 openPanel('travel','Choisir la valise','')
 el('travel').innerHTML='<small>Les thèmes favorisent certains objets. Le choix reste gratuit.</small><button class="minor" data-choice="-1">Rotation automatique</button>'+themes.map(([name,,,,,,desc],i)=>'<button class="route" data-choice="'+i+'"><img src="routes/'+i+'.jpg" alt=""><span>'+name+(i===p.choice?' ✓':'')+'<small>'+desc+'</small></span></button>').join('')
 el('travel').querySelectorAll('button').forEach(b=>b.onclick=()=>{p.choice=Number(b.dataset.choice);persist();displayTrip();panel.close()})
}
function welcome(){
 if(active||pending||panel.open)return
 const p=journey()
 if(p.notified!==p.day)passport()
}
