function buildCase(){
 const T=LR3,canvas=el('stage'),scene=new T.Scene(),camera=new T.OrthographicCamera(-4,4,4,-4,.1,60)
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
 renderer.setPixelRatio(Math.min(2,devicePixelRatio))
 camera.position.set(0,5.2,10);camera.lookAt(0,.24,0)
 const navy=0x102343,gold=0xffb52a,orange=0xe84310
 function place(parent,o,x=0,y=0,z=0){parent.add(o);o.position.set(x,y,z);return o}
 function part(p,g,c,x,y,z){
 return place(p,new T.Mesh(g,new T.MeshStandardMaterial({color:c,roughness:.36,metalness:c===gold?.42:.09})),x,y,z)}
 function box(p,c,w,h,d,x,y,z,r=.07){return part(p,new T.RoundedBoxGeometry(w,h,d,2,r),c,x,y,z)}
 place(scene,new T.HemisphereLight(0xfffaff,0x9396ec,1.45))
 place(scene,new T.DirectionalLight(0xffedcd,2.7),4,7,5)
 place(scene,new T.DirectionalLight(0x66eeff,3),-4,2,-3)
 const bag=place(scene,new T.Group()),lid=place(bag,new T.Group(),0,.54,-1.47)
 const locks=[]
 const base=part(scene,new T.CylinderGeometry(3.05,3.13,.25,64),navy,0,-.78,0)
 const ring=part(scene,new T.TorusGeometry(3.02,.034,8,80),0x00eeff,0,-.65,0)
 ring.rotation.x=Math.PI/2;ring.material.emissive.set(0x00becd)
 box(bag,orange,4.7,1.14,3,0,-.07,0,.32)
 box(bag,navy,4.66,.15,2.97,0,.48,0)
 box(bag,0x314068,4.26,.06,2.59,0,.58,0)
 box(lid,orange,4.7,.94,3,0,.55,1.47,.32)
 box(lid,gold,4.68,.08,2.99,0,.08,1.47)
 box(lid,navy,4.25,.04,2.55,0,.03,1.47)
 for(let i=-4;i<=4;i++)box(lid,0xff6825,.17,.105,2.37,i*.42,1.01,1.47)
 for(const s of [-1,1]){
 for(const z of [-1,1]){
 box(lid,navy,.57,.84,.59,2.065*s,.55,1.47+1.21*z,.17)
 box(lid,gold,.13,.06,.13,2.09*s,1.02,1.47+1.23*z)
 box(bag,navy,.55,.49,.55,2.09*s,-.38,1.23*z,.13)
 }
 box(bag,gold,.23,.23,.48,s*.61,-.17,1.62)
 box(bag,navy,.54,.57,.16,s*1.52,.24,1.51)
 const l=place(bag,new T.Group(),s*1.52,.83,1.57)
 box(l,gold,.43,.76,.14,0,-.26,0)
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
 const stamp=place(lid,new T.Mesh(new T.PlaneGeometry(2.12,1.06),new T.MeshBasicMaterial({map:tex})),.22,1.08,1.54)
 stamp.rotation.order='YXZ';stamp.rotation.x=-Math.PI/2;stamp.rotation.y=-.22
 // Leather bands, stitched piping and brass hardware
 for(const x of [-1.52,1.52]){
 box(lid,navy,.34,1,3.026,x,.56,1.47,.14)
 for(const dx of [-.126,.126])box(lid,gold,.024,.024,2.82,x+dx,1.063,1.47)
 box(bag,navy,.34,1.09,3.03,x,-.04,0,.16)
 for(const y of [.12,.78])box(bag,gold,.55,.09,.19,x,y,1.55)
 }
 for(let i=-5;i<=5;i++){
 const pad=box(lid,0x55213a,.36,.076,2.38,i*.37,.003,1.47)
 pad.rotation.y=.035
 }
 for(const s of [-1,1]){
 box(bag,gold,4.35,.052,.054,0,.572,s*1.34)
 box(bag,gold,.055,.052,2.7,s*2.15,.572,0)
 }
 const aura=document.createElement('canvas');aura.width=aura.height=128
 const pen=aura.getContext('2d'),grad=pen.createRadialGradient(64,64,0,64,64,64)
 grad.addColorStop(0,'white');grad.addColorStop(.4,'#ffffff88');grad.addColorStop(1,'#ffffff00')
 pen.fillStyle=grad;pen.fillRect(0,0,128,128)
 const map=new T.CanvasTexture(aura)
 const halo=place(scene,new T.Sprite(new T.SpriteMaterial({map,blending:T.AdditiveBlending,depthWrite:false,transparent:true})))
 const light=place(scene,new T.PointLight(0xffbe55,0,5),0,1.2,.6)
 const sparks=Array.from({length:24},(_,i)=>{
 const o=part(scene,new T.OctahedronGeometry(.055),gold,0,0,0)
 o.material.emissive.set(0xffb538);return o
 })
 const carrier=place(scene,new T.Group()),prizes=items.map((_,n)=>place(carrier,collectible(T,n,part,box)))
 let drag=null,opening=false,frameId
 function draw(){renderer.render(scene,camera)}
 function resize(){
 let w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return
 renderer.setSize(w,h,false)
 const unit=Math.max(6.6/w,5.65/h)/2
 Object.assign(camera,{left:-w*unit,right:w*unit,top:h*unit,bottom:-h*unit})
 camera.updateProjectionMatrix();draw()
 }
 window.addEventListener('resize',resize)
 canvas.onpointerdown=e=>{drag=e.clientX;canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{if(drag!==null&&!opening){bag.rotation.y+=(e.clientX-drag)*.016;drag=e.clientX;draw()}}
 canvas.onlostpointercapture=()=>drag=null
 el('spin').onclick=()=>{if(!opening){bag.rotation.y+=Math.PI/3;draw()}}
 const clamp=x=>Math.max(0,Math.min(x,1)),ease=x=>.5-.5*Math.cos(Math.PI*clamp(x))
 return {
 reset(){
 cancelAnimationFrame(frameId)
 opening=false;bag.rotation.y=-.38;lid.rotation.x=0;locks.forEach(l=>l.rotation.x=0)
 bag.position.y=-.19;bag.scale.setScalar(1)
 base.position.y=-.96;ring.position.y=-.83
 carrier.visible=halo.visible=false;light.intensity=0;sparks.forEach(o=>o.visible=false)
 canvas.parentNode.classList.add('model');resize()
 },
 open(done){
 opening=true
 const angle=bag.rotation.y,from=angle-Math.round(angle/(Math.PI*2))*Math.PI*2
 const start=performance.now(),index=items.indexOf(item)
 prizes.forEach((o,i)=>o.visible=i===index)
 halo.material.color.set(index>=6?0xffab35:0x57aeff)
 let chimed=false
 function frame(t){
 const f=matchMedia('(prefers-reduced-motion: reduce)').matches?1:clamp((t-start)/1850)
 const opening=ease((f-.18)/.37),rise=ease((f-.42)/.51)
 bag.rotation.y=from*(1-ease(f/.28))-.09*opening
 locks.forEach((l,i)=>l.rotation.x=-2*ease((f-.075-i*.035)/.15))
 lid.rotation.x=-1.85*opening-.063*Math.sin(clamp((f-.5)*8)*Math.PI)
 bag.scale.setScalar(1-.24*opening)
 bag.position.y=-.19-.93*opening
 base.position.y=bag.position.y-.64*bag.scale.y-.13;ring.position.y=base.position.y+.13
 light.intensity=opening*(12-8*rise)
 carrier.visible=halo.visible=f>.42
 carrier.position.set(0,-.54+2.42*rise+.16*Math.sin(clamp((f-.78)/.22)*Math.PI),.17+rise*.77)
 carrier.scale.setScalar(.06+.86*rise)
 carrier.rotation.set(-.04+.41*rise,(rise-1)*Math.PI*1.35+.14,0)
 halo.position.copy(carrier.position);halo.position.z-=.62
 halo.scale.setScalar(2.6+rise*2.6);halo.material.opacity=.8-.36*rise
 sparks.forEach((o,i)=>{
 const p=clamp((f-.41-i%5*.028)/.59),a=i*2.4
 o.visible=p>0
 o.position.set(Math.cos(a)*p*2.85,-.56+p*(4.4+i%4*.58)-2.94*p*p,Math.sin(a)*p*1.7)
 o.scale.set(1,2.4,1).multiplyScalar(Math.sin(p*Math.PI));o.rotation.z=a+f*6
 })
 if(!chimed&&f>.53){tone(698);chimed=true}
 draw()
 if(f<1)frameId=requestAnimationFrame(frame);else done()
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
 el('tag').hidden=false
 secret=save.wins===0||Math.random()<.2
 el('spin').hidden=false
 try{model??=buildCase();model.reset()}
 catch{model=null;el('spin').hidden=true;el('stage').parentNode.classList.remove('model')}
}
function unpack(won,guess,complete){
 buttons('Ouverture…',null);el('action').disabled=true
 el('spin').hidden=true
 el('tag').hidden=true
 el('info').textContent='Découverte en cours…'
 tone(330)
 const done=()=>{tone(1046);complete(guess,won&&secret?75:0)}
 if(model)model.open(done)
 else done()
}
