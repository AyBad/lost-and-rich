function buildCase(){
 const T=LR3,canvas=el('stage'),scene=new T.Scene(),camera=new T.PerspectiveCamera(32,1,.1,60)
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
 renderer.setPixelRatio(Math.min(2,devicePixelRatio))
 camera.position.set(0,5.2,10);camera.lookAt(0,.24,0)
 const navy=0x102343,gold=0xffb52a,orange=0xde430e
 function place(parent,o,x=0,y=0,z=0){parent.add(o);o.position.set(x,y,z);return o}
 const shells=[],ribs=[]
 function part(p,g,c,x,y,z){
 const metal=c===gold
 const m=new T.MeshStandardMaterial({color:c,roughness:metal?.26:.34,metalness:metal?.47:.09})
 m.onBeforeCompile=shader=>{
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
 vec3 ray=reflect(-normalize(vViewPosition),normal);
 float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
 float strip=smoothstep(.83,.96,ray.y)*.65 + smoothstep(.96,.995,dot(ray,normalize(vec3(-.6,.6,.35))))*.94;
 float shine=pow(max(0.,dot(ray,normalize(vec3(.8,.45,.6)))),30.);
 outgoingLight+=vec3(.39,.66,1.)*edge*.68 + vec3(1.,.79,.52)*(strip+shine)*(.12+metalnessFactor);
 outgoingLight+=metalnessFactor*diffuseColor.rgb*(smoothstep(-.4,.15,ray.y)*.73+.24);
 #include <opaque_fragment>`)
 }
 if(c===orange)shells.push(m);if(c===0xff6825)ribs.push(m)
 return place(p,new T.Mesh(g,m),x,y,z)}
 function box(p,c,w,h,d,x,y,z,r=.07){return part(p,new T.RoundedBoxGeometry(w,h,d,2,r),c,x,y,z)}
 place(scene,new T.HemisphereLight(0xfffaff,0x9396ec,.86))
 place(scene,new T.DirectionalLight(0xffedcd,2.15),4,7,5)
 place(scene,new T.DirectionalLight(0x66eeff,2.3),-4,2,-3)
 const bag=place(scene,new T.Group()),lid=place(bag,new T.Group(),0,.54,-1.47)
 const locks=[]
 const base=part(scene,new T.CylinderGeometry(3.05,3.13,.25,64),navy,0,-.78,0)
 const ring=part(scene,new T.TorusGeometry(3.02,.034,8,80),0x00eeff,0,-.65,0)
 ring.rotation.x=Math.PI/2;ring.material.emissive.set(0x00becd)
 box(bag,orange,4.7,1.14,3,0,-.07,0,.32)
 box(bag,navy,4.66,.15,2.97,0,.48,0)
 box(bag,0x1b1031,4.26,.06,2.59,0,.58,0)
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
 const pad=box(lid,0x39102f,.36,.076,2.38,i*.37,.003,1.47)
 pad.rotation.y=.035
 }
 for(const s of [-1,1]){
 box(bag,gold,4.35,.052,.054,0,.572,s*1.34)
 box(bag,gold,.055,.052,2.7,s*2.15,.572,0)
 }
 // Embossed flight badge and lock cylinders
 function badge(parent,x,y,z,rad){
 const c=document.createElement('canvas');c.width=c.height=256
 const pen=c.getContext('2d')
 pen.beginPath();pen.arc(128,128,124,0,Math.PI*2);pen.fillStyle='#ffca64';pen.fill()
 pen.beginPath();pen.arc(128,128,108,0,Math.PI*2);pen.fillStyle='#092642';pen.fill()
 pen.fillStyle='#ffd786';pen.beginPath()
 for(const [a,b] of [[128,36],[140,52],[144,98],[214,146],[214,162],[143,136],[141,182],[165,202],[165,213],[128,204],[91,213],[91,202],[115,182],[113,136],[42,162],[42,146],[112,98],[116,52]])pen.lineTo(a,b)
 pen.fill()
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace
 const o=place(parent,new T.Mesh(new T.PlaneGeometry(rad,rad),new T.MeshBasicMaterial({map:t,alphaTest:.5})),x,y,z)
 o.rotation.z=-.42
 }
 badge(bag,.03,.044,1.51,.64)
 for(const s of [-1,1]){
 const l=locks[s===1?1:0]
 const bolt=part(l,new T.CylinderGeometry(.11,.11,.08,16),gold,0,-.34,.116)
 bolt.rotation.x=Math.PI/2
 box(l,navy,.032,.124,.015,0,-.34,.161)
 for(const z of [-1,1]){
 box(bag,gold,.098,.098,.044,2.025*s,-.41,1.513*z)
 box(lid,gold,.098,.098,.044,2.025*s,.55,1.47+1.515*z)
 }
 box(bag,gold,.102,.244,.24,s*.56,-.17,1.87)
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
 const code=place(lid,new T.Group())
 const ornaments=themes.map(()=>place(code,new T.Group()))
 for(let i=1;i<=6;i++){
 const root=ornaments[i]
 for(const sign of [-1,1]){
 const x=sign*1.94
 if(i===1){
 for(let j=0;j<5;j++)box(root,gold,.09,.04,.32+j%3*.22,x+.103*(j-2),1.09,1.48)
 }else if(i===2){
 for(const z of [.95,1.45,1.95])box(root,gold,.29,.04,.29,x,1.095,z).rotation.y=.785
 }else if(i===3){
 for(const angle of [0,Math.PI/2])box(root,0x33ffee,.16,.07,.61,x,1.1,1.5).rotation.y=angle
 }else if(i===4){
 const dial=part(root,new T.TorusGeometry(.244,.035,8,32),gold,x,1.11,1.5)
 dial.rotation.x=Math.PI/2;box(root,0xf13e21,.09,.04,.39,x,1.11,1.5).rotation.y=.45
 }else if(i===5){
 for(let j=0;j<9;j++)box(root,gold,.065,.045,.065,x,1.1,.69+j*.2)
 }else{
 box(root,0xa447ff,.34,.06,.34,x,1.09,1.5).rotation.y=.785
 box(root,navy,.188,.07,.188,x,1.1,1.5).rotation.y=.785
 }
 }
 }
 const carrier=place(scene,new T.Group()),prizes=[]
 // Contact shading follows the suitcase instead of the camera.
 const shadowCanvas=document.createElement('canvas');shadowCanvas.width=512;shadowCanvas.height=384
 const sc=shadowCanvas.getContext('2d')
 for(let j=40;j>=0;j-=2){
 sc.fillStyle='rgba(0,4,22,.135)';sc.beginPath()
 if(sc.roundRect)sc.roundRect(52-j,62-j,408+2*j,260+2*j,20+j);else sc.rect(52-j,62-j,408+2*j,260+2*j);sc.fill()
 }
 const shadow=place(bag,new T.Mesh(new T.PlaneGeometry(5.65,4.24),new T.MeshBasicMaterial({map:new T.CanvasTexture(shadowCanvas),transparent:true,depthWrite:false})),0,-.631,0)
 shadow.rotation.x=-Math.PI/2
 const core=place(bag,new T.Mesh(new T.PlaneGeometry(4.22,2.52),new T.MeshBasicMaterial({map,color:0xffb019,blending:T.AdditiveBlending,transparent:true,depthWrite:false})),0,.622,0)
 core.rotation.x=-Math.PI/2
 const dim=place(scene,new T.Mesh(new T.PlaneGeometry(50,50),new T.MeshBasicMaterial({color:0x100833,transparent:true,depthWrite:false})),0,0,-5)
 const fire=place(scene,new T.Sprite(new T.SpriteMaterial({map,color:0xff9834,blending:T.AdditiveBlending,depthWrite:false,transparent:true})))
 const streaks=[]
 for(let i=0;i<11;i++){
 const ray=place(scene,new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({color:0xffcc66,transparent:true,opacity:.35,depthWrite:false,blending:T.AdditiveBlending,map})))
 streaks.push(ray)
 }
 const stars=[]
 for(let i=0;i<12;i++){
 let star=place(scene,new T.Group())
 for(const r of [0,Math.PI/2]){
 const o=place(star,new T.Sprite(new T.SpriteMaterial({map,color:0xffeaae,transparent:true,blending:T.AdditiveBlending,depthWrite:false,rotation:r})))
 o.scale.set(.075,.78,1)
 }
 stars.push(star)
 }
 const mood=place(scene,new T.DirectionalLight(0xffbb60,2),-4,2,4)
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 let last=0,orbit=0
 function sweep(t,k){
 mood.position.set(6*Math.sin(t*1.6),3,5*Math.cos(t*1.6))
 ring.material.emissiveIntensity=.9+.25*Math.sin(t*3)
 const angle=.52+.12*Math.sin(t*1.3)-.14*k
 camera.position.set(0,Math.sin(angle)*11,Math.cos(angle)*11)
 camera.lookAt(0,.14+.32*k,0)
 camera.updateProjectionMatrix()
 }
 function still(t){
 if(opening||!canvas.clientWidth)return
 if(t-last>32&&drag===null){
 last=t
 const a=.23*Math.sin(t*.00095)
 bag.rotation.y+=a-orbit;orbit=a
 sweep(t*.001,0)
 camera.zoom=1.04+.032*Math.sin(t*.0019)
 draw()
 }
 frameId=requestAnimationFrame(still)
 }
 let inspecting=false,turn=0,drag=null,opening=false,frameId
 function draw(){renderer.render(scene,camera)}
 function resize(){
 let w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return
 renderer.setSize(w,h,false)
 camera.aspect=w/h
 camera.fov=2*Math.atan(Math.max(3.55*h/w,2.94)/11)*180/Math.PI
 camera.updateProjectionMatrix();draw()
 }
 window.addEventListener('resize',resize)
 canvas.onpointerdown=e=>{drag=e.clientX;canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{
 if(drag===null)return
 const delta=(e.clientX-drag)*.016
 if(inspecting){turn+=delta;carrier.rotation.y+=delta}
 else if(!opening)bag.rotation.y+=delta
 drag=e.clientX;draw()
 }
 canvas.onlostpointercapture=()=>drag=null
 el('spin').onclick=()=>{if(!opening){bag.rotation.y+=Math.PI/3;draw()}}
 const clamp=x=>Math.max(0,Math.min(x,1)),ease=x=>.5-.5*Math.cos(Math.PI*clamp(x))
 return {
 reset(){
 const [,tag,shell,rib]=themes[theme]
 shells.forEach(m=>m.color.set(shell));ribs.forEach(m=>m.color.set(rib))
 ornaments.forEach((o,i)=>o.visible=i===theme)
 ctx.fillStyle='#ffedbd';ctx.fillRect(0,0,350,158)
 ctx.fillStyle='#122846';ctx.font='900 132px sans-serif';ctx.fillText(tag,26,149,315)
 tex.needsUpdate=true

 cancelAnimationFrame(frameId)
 opening=false;inspecting=false;turn=0;bag.rotation.y=-.38;lid.rotation.x=0;locks.forEach(l=>l.rotation.x=0)
 bag.position.y=-.19;bag.scale.setScalar(1)
 base.position.y=-.96;ring.position.y=-.83
 carrier.visible=halo.visible=false;light.intensity=0;sparks.forEach(o=>o.visible=false)
 camera.position.x=0;orbit=0;last=0;sweep(0,0);camera.zoom=1.04
 dim.material.opacity=core.material.opacity=fire.material.opacity=0
 streaks.forEach(o=>o.material.opacity=0);stars.forEach(o=>o.scale.setScalar(0))
 canvas.parentNode.classList.add('model');resize()
 if(!reduced)frameId=requestAnimationFrame(still)
 },
 open(done,again=false){
 inspecting=false;turn=0
 opening=true;cancelAnimationFrame(frameId)
 const from=Math.atan2(Math.sin(bag.rotation.y),Math.cos(bag.rotation.y))
 const start=performance.now(),index=items.indexOf(item)
 if(!prizes[index])prizes[index]=place(carrier,collectible(T,index,part,box))
 prizes.forEach((o,i)=>o.visible=i===index)
 const hue=hues[item[3]]
 halo.material.color.set(hue);fire.material.color.set(hue);light.color.set(hue)
 let chimed=false,finished=false,clicked=false
 function frame(t){
 if(!canvas.clientWidth&&finished)return
 const sec=reduced?2.45:(again?1.12:0)+(t-start)/1000
 const f=clamp(sec/2.45),pop=again?1:ease((f-.25)/.25),rise=ease((f-.47)/.37)
 const burst=Math.sin(Math.PI*clamp((f-.31)/.5))
 const tension=Math.sin(Math.PI*clamp(f/.3))
 const rebound=Math.sin(Math.PI*clamp((f-.47)/.17))
 const glide=Math.sin(Math.PI*clamp((f-.8)/.2))
 const after=Math.max(0,sec-2.45)
 sweep(sec+.55,pop)
 camera.zoom=1.035+.19*tension-.1*burst+.09*rise
 camera.position.x=(again?.5:2.8)*Math.sin(f*Math.PI*1.6)*Math.sin(Math.PI*f)
 camera.lookAt(0,.14+.32*pop,0)
 camera.updateProjectionMatrix()
 bag.rotation.y=from*(1-ease(f/.38))+.19*pop+.04*Math.sin(sec*28)*tension
 locks.forEach((l,i)=>l.rotation.x=-2.62*ease((f-.08-i*.06)/.09))
 lid.rotation.x=-1.98*pop-.19*rebound
 bag.scale.setScalar(1-.21*pop)
 bag.position.y=-.19-.97*pop-.055*tension
 base.position.y=bag.position.y-.64*bag.scale.y-.13;ring.position.y=base.position.y+.13
 dim.material.opacity=pop*.74
 core.material.opacity=pop*(.55+burst*.26)
 light.intensity=pop*(2+burst*8)
 light.position.set(0,-.25,1.3)
 carrier.visible=halo.visible=f>.47
 carrier.position.set(.32*burst*Math.sin(sec*4),-.62+2.18*rise+.16*glide+.072*Math.sin(after*2.7),.12+rise*1.62)
 carrier.scale.setScalar(.045+1.015*rise+.06*glide)
 carrier.rotation.set(-.6+.26*rise+.1*Math.sin(after*2.2),(rise-1)*Math.PI*2+.24+turn+.48*Math.sin(after*1.85),-.12*burst+.06*Math.sin(after*2))
 halo.position.copy(carrier.position);halo.position.z-=.71
 halo.scale.setScalar(2.6+rise*2.6);halo.material.opacity=.8-.23*rise
 fire.position.set(0,-.37+.68*burst,1.22)
 fire.scale.set(6.7,1.8+3*burst,1);fire.material.opacity=pop*(.24+.43*burst)
 streaks.forEach((o,i)=>{
 const a=(i-5)*.24+.12*Math.sin(sec*2+i)
 o.position.set(2*Math.sin(a),-.43+2*Math.cos(a),.73)
 o.rotation.z=-a;o.scale.set(.19+.15*Math.sin(i),6,1)
 o.material.opacity=pop*(.085+.41*burst)
 })
 stars.forEach((o,i)=>{
 const a=2.4*i+sec*.33,d=1.34+.54*Math.sin(i*12)
 o.position.set(Math.sin(a)*d,1.33+Math.cos(a)*d*.92,2.14)
 o.scale.setScalar(rise*Math.pow(.5+.5*Math.sin(i*7+sec*4),4))
 })
 sparks.forEach((o,i)=>{
 const p=clamp((f-.315-i%5*.021)/.62),a=i*2.4
 o.visible=p>0&&p<1
 o.position.set(Math.cos(a)*p*3.35,-.4+p*(7.6+i%4*.7)-7.68*p*p,Math.sin(a)*p*2.4+1)
 o.scale.set(1,1.75,1).multiplyScalar(Math.sin(p*Math.PI));o.rotation.set(a+f*10,f*8,a+f*6)
 })
 if(!clicked&&f>.18){tone(440);clicked=true}
 if(!chimed&&f>.49){tone(698);chimed=true}
 draw()
 if(!finished&&f>=1){finished=true;inspecting=true;done()}
 if(!reduced)frameId=requestAnimationFrame(frame)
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
 catch{model=null;el('spin').hidden=true;el('stage').parentNode.classList.remove('model');el('stage').parentNode.style.backgroundImage='url(routes/'+theme+'.jpg)'}
}
