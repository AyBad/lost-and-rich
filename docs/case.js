function buildCase(){
 const T=LR3,canvas=el('stage'),scene=new T.Scene(),camera=new T.OrthographicCamera(-4,4,4,-4,.1,60)
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
 renderer.setPixelRatio(Math.min(2,devicePixelRatio))
 camera.position.set(0,7,10);camera.lookAt(0,.35,0)
 const navy=0x102343,gold=0xffb52a,orange=0xf44616
 function place(parent,o,x=0,y=0,z=0){parent.add(o);o.position.set(x,y,z);return o}
 function part(p,g,c,x,y,z){
 return place(p,new T.Mesh(g,new T.MeshStandardMaterial({color:c,roughness:.36,metalness:c===gold?.42:.09})),x,y,z)}
 function box(p,c,w,h,d,x,y,z,r=.07){return part(p,new T.RoundedBoxGeometry(w,h,d,2,r),c,x,y,z)}
 place(scene,new T.HemisphereLight(0xfffaff,0x9396ec,1.65))
 place(scene,new T.DirectionalLight(0xffedcd,2.7),4,7,5)
 place(scene,new T.DirectionalLight(0x66eeff,3),-4,2,-3)
 const bag=place(scene,new T.Group()),lid=place(bag,new T.Group(),0,.28,-1.47)
 const locks=[]
 part(scene,new T.CylinderGeometry(3.22,3.28,.25,64),navy,0,-.78,0)
 const ring=part(scene,new T.TorusGeometry(3.14,.043,8,80),0x00eeff,0,-.65,0)
 ring.rotation.x=Math.PI/2;ring.material.emissive.set(0x00becd)
 box(bag,orange,4.7,.91,3,0,-.18,0,.24)
 box(bag,navy,4.64,.1,2.96,0,.29,0)
 box(bag,0x314068,4.21,.06,2.53,0,.36,0)
 box(lid,orange,4.7,.69,3,0,.45,1.47,.24)
 box(lid,gold,4.68,.08,2.99,0,.08,1.47)
 box(lid,navy,4.25,.04,2.55,0,.03,1.47)
 for(let i=-4;i<=4;i++)box(lid,0xff6825,.14,.08,2.34,i*.42,.79,1.47)
 for(const s of [-1,1]){
 for(const z of [-1,1]){
 box(lid,navy,.56,.67,.53,2.09*s,.47,1.47+1.23*z,.14)
 box(lid,gold,.13,.06,.13,2.09*s,.81,1.47+1.23*z)
 box(bag,navy,.55,.49,.55,2.09*s,-.38,1.23*z,.13)
 }
 box(bag,gold,.23,.23,.48,s*.61,-.17,1.62)
 box(bag,navy,.5,.38,.16,s*1.52,.05,1.51)
 const l=place(bag,new T.Group(),s*1.52,.52,1.57)
 box(l,gold,.43,.69,.14,0,-.26,0)
 box(l,navy,.21,.17,.04,0,-.36,.08)
 locks.push(l)
 }
 box(bag,navy,1.42,.22,.21,0,-.17,1.87)
 const decal=document.createElement('canvas');decal.width=512;decal.height=256
 const ctx=decal.getContext('2d')
 ctx.fillStyle='#ffedbd';ctx.fillRect(0,0,512,256)
 ctx.fillStyle='#122846';ctx.font='900 132px sans-serif';ctx.fillText('DXB',26,149)
 ctx.fillStyle='#ca3c1f';ctx.font='bold 48px sans-serif';ctx.fillText('✈  LOST & RICH',29,218)
 for(let i=0;i<16;i++)ctx.fillRect(355+i*8,30,i%3+2,120)
 const tex=new T.CanvasTexture(decal);tex.colorSpace=T.SRGBColorSpace
 const stamp=place(lid,new T.Mesh(new T.PlaneGeometry(2.12,1.06),new T.MeshBasicMaterial({map:tex})),.22,.85,1.54)
 stamp.rotation.order='YXZ';stamp.rotation.x=-Math.PI/2;stamp.rotation.y=-.22
 let drag=null,opening=false
 function draw(){renderer.render(scene,camera)}
 function resize(){
 let w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return
 renderer.setSize(w,h,false)
 const unit=Math.max(7/w,6/h)/2
 Object.assign(camera,{left:-w*unit,right:w*unit,top:h*unit,bottom:-h*unit})
 camera.updateProjectionMatrix();draw()
 }
 window.addEventListener('resize',resize)
 canvas.onpointerdown=e=>{drag=e.clientX;canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{if(drag!==null&&!opening){bag.rotation.y+=(e.clientX-drag)*.016;drag=e.clientX;draw()}}
 canvas.onlostpointercapture=()=>drag=null
 el('spin').onclick=()=>{if(!opening){bag.rotation.y+=Math.PI/3;draw()}}
 return {
 reset(){
 opening=false;bag.rotation.y=-.34;lid.rotation.x=0;locks.forEach(l=>l.rotation.x=0)
 canvas.parentNode.classList.add('model');resize()
 },
 open(done){
 opening=true
 const angle=bag.rotation.y%(Math.PI*2),from=angle-Math.round(angle/(Math.PI*2))*Math.PI*2
 const start=performance.now(),clamp=n=>Math.min(1,Math.max(0,n))
 function frame(t){
 const f=clamp((t-start)/1100)
 bag.rotation.y=from*(1-clamp(f*3))
 locks.forEach(l=>l.rotation.x=-1.85*clamp((f-.25)*5))
 lid.rotation.x=-1.69*(1-Math.cos(Math.PI*clamp((f-.45)/.55)))/2
 draw()
 if(f<1)requestAnimationFrame(frame);else done()
 }
 frame(start)
 }}
}
let model,sound=false,audio,secret
function tone(hz){
 if(!sound)return
 try{
 audio??=new AudioContext()
 const o=audio.createOscillator(),g=audio.createGain()
 o.frequency.value=hz;o.connect(g);g.connect(audio.destination)
 g.gain.setValueAtTime(.08,audio.currentTime)
 g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.28)
 o.start();o.stop(audio.currentTime+.3)
 }catch{}
}
el('sound').onclick=()=>{
 sound=!sound;el('sound').textContent=sound?'Son activé':'Son coupé';tone(523)
}
function setupCase(){
 secret=save.wins===0||Math.random()<.2
 el('spin').hidden=false
 try{model??=buildCase();model.reset()}
 catch{model=null;el('spin').hidden=true;el('stage').parentNode.classList.remove('model')}
}
function unpack(won,guess,complete){
 buttons('Ouverture…',null);el('action').disabled=true
 el('spin').hidden=true
 tone(310)
 function inspect(){
 tone(730)
 if(!won)return complete(guess,0)
 const loot=el('loot')
 loot.hidden=false
 loot.innerHTML='<span>'+item[0]+'</span><small>'+item[1]+'</small><canvas id="dust" width="240" height="180"></canvas>'
 const dust=el('dust')
 let ctx
 try{ctx=dust.getContext('2d')}catch{}
 el('info').textContent='Frotte la poussière pour découvrir la valeur ou utilise le bouton.'
 let finished=false
 function clean(){
 if(finished)return
 finished=true;dust.remove();tone(880)
 if(!secret)return complete(null,0)
 loot.innerHTML='<span>🗝️</span>Double fond !<small>Une clé sous la doublure…</small>'
 el('info').textContent='Une poche secrète se cache dans la valise.'
 buttons('Fouiller la poche',()=>{tone(1050);complete(null,75)})
 }
 buttons('Restaurer',clean)
 if(!ctx)return
 ctx.fillStyle='#956041';ctx.fillRect(0,0,240,180)
 for(let i=0;i<600;i++){
 ctx.fillStyle=i%2?'#b88550':'#693b2c'
 ctx.beginPath();ctx.arc(Math.random()*240,Math.random()*180,Math.random()*6,0,7);ctx.fill()
 }
 ctx.globalCompositeOperation='destination-out'
 const cells=new Set()
 function rub(e){
 const b=dust.getBoundingClientRect(),x=(e.clientX-b.left)*240/b.width,y=(e.clientY-b.top)*180/b.height
 if(x<0||x>=240||y<0||y>=180)return
 ctx.beginPath();ctx.arc(x,y,38,0,7);ctx.fill()
 cells.add(Math.floor(x/40)+6*Math.floor(y/45))
 if(cells.size>=8)clean()
 }
 dust.onpointerdown=e=>{dust.setPointerCapture(e.pointerId);rub(e)}
 dust.onpointermove=e=>{if(dust.hasPointerCapture(e.pointerId))rub(e)}
 }
 if(model&&!matchMedia('(prefers-reduced-motion: reduce)').matches)model.open(inspect)
 else inspect()
}
