let key='lostRich',auth,active=false,pending=false
const panel=el('panel')
function persist(){
 try{localStorage.setItem(key,JSON.stringify(save))}
 catch{alert('Stockage indisponible. Les changements seront perdus à la fermeture.')}
}
function home(){
 active=false
 el('game').hidden=true
 el('home').hidden=false
 el('profile').textContent=(save.avatar||'😎 Pilote').split(' ')[0]+' '+(save.nick||'Voyageur')+'  ✎'
 el('wallet').textContent='🪙 '+save.cash+' $'
 el('ticket').innerHTML='✦　Défi Flair　'+(save.flair||0)+'/3　·　+100 $<span>Devine si ton rival fera un bénéfice.</span>'
 displayTrip()
 el('album').textContent='Collection '+save.seen.length+'/'+items.length
}
function openPanel(id,title,detail=''){
 for(const name of ['edit','grid','login','travel'])el(name).hidden=name!==id
 el('detail').textContent=detail
 el('heading').textContent=title
 panel.showModal()
}
el('close').onclick=()=>panel.close()
panel.onclose=()=>{el('pwd').value='';el('message').textContent=''}
el('profile').onclick=()=>{
 el('nickname').value=save.nick||''
 el('avatar').value=save.avatar||'😎 Pilote'
 openPanel('edit','Carte de voyage',save.wins+' enchères gagnées sur cet appareil')
}
el('apply').onclick=()=>{
 save.nick=el('nickname').value.trim()||'Voyageur'
 save.avatar=el('avatar').value
 persist();home();panel.close()
}
el('ticket').onclick=()=>openPanel('rules','Le flair du voyageur','Quand un rival remporte la valise, prédis si sa revente dépassera la mise. Trois bonnes réponses te rapportent 100 $. Une erreur ne retire aucun point. Astuce : scanne la valise avant le départ !')
el('album').onclick=()=>{
 el('grid').innerHTML=items.map(([icon,name,value,t])=>save.seen.includes(name)?'<div>'+thumbnail(name)+name+'<small style="color:'+hues[t]+'">'+tiers[t]+'</small><b>'+value+' $</b></div>':'<div><span>🔒</span>À découvrir</div>').join('')
 openPanel('grid','Mes trouvailles','Gagne une enchère pour ajouter son objet.')
}
el('play').onclick=()=>{
 active=true
 el('home').hidden=true
 el('game').hidden=false
 const me=document.querySelector('#game section div:last-child')
 me.querySelector('span').textContent=(save.avatar||'😎').split(' ')[0]
 me.lastChild.textContent=save.nick||'Toi'
 me.style.overflowWrap='anywhere'
 round()
}
el('back').onclick=()=>{home();selectProfile(auth?.currentUser)}
function selectProfile(user){
 if(active)return
 const next=user?'lr:'+user.uid:'lostRich'
 if(next!==key){
 if(panel.open)panel.close()
 key=next
 try{save=JSON.parse(localStorage.getItem(key))||{cash:1000,seen:[],wins:0}}
 catch{save={cash:1000,seen:[],wins:0}}
 }
 home()
 el('status').textContent=user?(user.email||'Compte anonyme'):'Invité local'
 el('credentials').hidden=!!user&&!user.isAnonymous
 el('logout').hidden=!user
 el('guest').hidden=!!user
 el('verify').hidden=!user?.email||user.emailVerified
 el('google').hidden=location.protocol!=='https:'
}
el('account').onclick=()=>openPanel('login','Mon compte','Progression locale uniquement. Chaque compte a sa partie sur cet appareil. Un nouveau compte reprend une copie du profil invité. La désinstallation peut effacer tes gains.')
home()
selectProfile(null)
try{
 auth=firebase.auth()
 auth.languageCode='fr'
 auth.onAuthStateChanged(u=>{if(!pending){selectProfile(u);welcome()}})
}catch{el('status').textContent='Connexion indisponible'}
async function connect(mode){
 if(pending)return
 const email=el('email').value.trim(),pwd=el('pwd').value
 const report=t=>el('message').textContent=t
 if(!auth||!navigator.onLine)return report('Connexion indisponible. Le solo reste accessible.')
 const user=auth.currentUser
 if(user?.isAnonymous&&['logout','signin'].includes(mode)&&!confirm('Tu perdras l’accès au compte anonyme. Crée un compte pour le conserver. Continuer ?'))return
 pending=true
 el('play').disabled=true
 const snapshot=JSON.stringify(save)
 report('Connexion en cours…')
 try{
 let result
 const provider=new firebase.auth.GoogleAuthProvider()
 switch(mode){
 case 'guest':result=await auth.signInAnonymously();break
 case 'google':result=await (user?.isAnonymous?user.linkWithPopup(provider):auth.signInWithPopup(provider));break
 case 'signup':result=await (user?.isAnonymous?user.linkWithCredential(firebase.auth.EmailAuthProvider.credential(email,pwd)):auth.createUserWithEmailAndPassword(email,pwd));break
 case 'signin':await auth.signInWithEmailAndPassword(email,pwd);break
 case 'logout':await auth.signOut();break
 case 'verify':await user.sendEmailVerification();return report('Vérifie ta boîte mail.')
 case 'reset':await auth.sendPasswordResetEmail(email);return report('Si un compte existe, consulte ta boîte mail.')
 }
 if(result&&(mode!=='google'||result.additionalUserInfo?.isNewUser)){
 const dest='lr:'+result.user.uid
 if(!localStorage.getItem(dest))localStorage.setItem(dest,snapshot)
 }
 el('pwd').value=''
 report(mode==='logout'?'Retour au profil invité.':'Compte actif sur cet appareil.')
 }catch(e){
 report(({'auth/unauthorized-domain':'Domaine à autoriser dans Firebase.','auth/weak-password':'Choisis un mot de passe plus long.','auth/invalid-email':'Vérifie ton adresse e-mail.','auth/invalid-credential':'Vérifie ton e-mail et ton mot de passe.','auth/network-request-failed':'Réseau indisponible.','auth/email-already-in-use':'Adresse déjà utilisée. Choisis Se connecter.'})[e.code]||'Opération impossible. Réessaie plus tard.')
 }finally{
 pending=false;el('play').disabled=false;selectProfile(auth.currentUser)
 }
}
for(const mode of ['signin','signup','google','guest','verify','reset','logout'])el(mode).onclick=()=>connect(mode)

el('passport').onclick=passport
el('themes').onclick=choose
setTimeout(welcome,1200)
window.addEventListener('pageshow',()=>{if(!active)displayTrip()})
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!active){displayTrip();welcome()}})
