// Display scale is independent of auction value. Local +Z faces the viewer.
function collectible(T,n,part,box){
 const g=new T.Group(),pi=Math.PI,tau=2*pi
 const ink=0x10141b,black=0x06080c,steel=0xc5cbd3,brass=0xffc475,cream=0xeee7d8,red=0xab2029,blue=0x103052
 const metal=new Set([steel,brass,0x596071])
 function finish(o,c){
 const m=o.material
 if(metal.has(c)){
 m.roughness=.21;m.metalness=.68
 m.onBeforeCompile=shader=>{
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
 vec3 v=reflect(-normalize(vViewPosition),normal);
 float a=dot(v,vec3(.39,.91,.12));
 float stripe=.19+.53*smoothstep(.04,.08,a)+1.55*smoothstep(.91,.97,cos(14.*a+.4))+.55*smoothstep(.95,.98,cos(21.*v.x));
 outgoingLight=outgoingLight*.34+diffuseColor.rgb*stripe;
 #include <opaque_fragment>`)
 }
 }else{
 m.roughness=.56;m.metalness=.015;m.onBeforeCompile=()=>{}
 }
 return o
 }
 const make=(shape,c,x=0,y=0,z=0)=>finish(part(g,shape,c,x,y,z),c)
 const block=(c,w,h,d,x,y,z,r=.04)=>finish(box(g,c,w,h,d,x,y,z,r),c)
 function oval(c,x,y,z,w,h,d){
 const o=make(new T.SphereGeometry(1,36,22),c,x,y,z);o.scale.set(w,h,d);return o
 }
 function disc(c,r,d,x,y,z){
 const o=make(new T.CylinderGeometry(r,r,d,64),c,x,y,z);o.rotation.x=pi/2;return o
 }
 const rim=(c,r,w,x,y,z)=>make(new T.TorusGeometry(r,w,10,64),c,x,y,z)
 function line(c,r,pts){
 const path=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)))
 return make(new T.TubeGeometry(path,Math.max(14,pts.length*3),r,10,false),c)
 }
 function panel(c,pts,depth,z,bevel=.02){
 const s=new T.Shape()
 pts.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));s.closePath()
 return make(new T.ExtrudeGeometry(s,{depth,bevelThickness:bevel,bevelSize:bevel,bevelSegments:4}),c,0,0,z-depth/2)
 }
 function texture(paint){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=512
 paint(canvas.getContext('2d'))
 const t=new T.CanvasTexture(canvas);t.colorSpace=T.SRGBColorSpace;return t
 }
 function face(size,x,y,z,paint){
 const o=make(new T.PlaneGeometry(size,size),0xffffff,x,y,z)
 o.material.map=texture(paint);o.material.alphaTest=.35;return o
 }
 function textile(o,u,v){
 const t=texture(ctx=>{
 ctx.fillStyle='#b8b8b8';ctx.fillRect(0,0,512,512)
 for(let y=0;y<512;y+=16)for(let x=0;x<512;x+=16){
 ctx.fillStyle=(x+y)%32?'#e1e1e1':'#888';ctx.fillRect(x,y,11,13)
 }
 })
 t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(u,v)
 o.material.bumpMap=t;o.material.bumpScale=.002;o.material.roughness=.86
 }
 function jewel(y,s){
 const verts=[],colors=[],palette=[0x235797,0x9fe0fa,0xeafcff,0x4583ca,0xffffff,0x84bdec,0xc3eeff,0x526fa6,0xefffff,0x5ba9d5,0xf4ddff]
 function vertex(i,r,h,shift=0){
 const a=(i+shift)*tau/16
 return [s*r*Math.cos(a),y+h*s,s*r*Math.sin(a)]
 }
 function tri(a,b,c,k){
 verts.push(...a,...b,...c)
 for(const j of [0,1,2])colors.push(...new T.Color(palette[(k*7+j)%palette.length]).toArray())
 }
 for(let i=0;i<16;i++){
 const a=vertex(i,.56,.37),b=vertex(i+1,.56,.37),p=vertex(i,1,0,.5),q=vertex(i+1,1,0,.5),d=vertex(i,.61,-.39),e=vertex(i+1,.61,-.39)
 tri(a,b,p,i);tri(p,q,b,i+2);tri(a,b,[0,y+.37*s,0],i+4)
 tri(p,q,e,i+6);tri(d,e,p,i+3);tri(d,e,[0,y-s*.96,0],i+7)
 }
 const shape=new T.BufferGeometry()
 shape.setAttribute('position',new T.Float32BufferAttribute(verts,3))
 shape.setAttribute('color',new T.Float32BufferAttribute(colors,3));shape.computeVertexNormals()
 const m=make(shape,0xffffff).material
 m.vertexColors=true;m.side=T.DoubleSide;m.roughness=.06
 m.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
 vec3 ray=reflect(-normalize(vViewPosition),normal);
 float fire=pow(abs(cos(7.*ray.x+3.*ray.z)),14.);
 outgoingLight=diffuseColor.rgb*(.18+1.6*pow(abs(sin(ray.y*5.+ray.x)),4.))+vec3(.92,.98,1.)*fire;
 #include <opaque_fragment>`)}
 }
 function barrel(c,a,b,h,y){return make(new T.CylinderGeometry(a,b,h,48),c,0,y,0)}
 function band(c,r,h,y){return barrel(c,r,r,h,y)}
 function label(word,x,y,z,size,c=cream){
 face(size,x,y,z,ctx=>{
 ctx.font='bold '+Math.floor(640/word.length)+'px serif'
 ctx.fillStyle='#'+c.toString(16).padStart(6,'0')
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(word,256,256,496)
 })
 }
 switch(n){
 case 0:
 for(const x of [-.54,.48]){
 const sock=line(blue,.305,[[x,1.04,0],[x-.04,.32,0],[x-.08,-.48,0],[x+.09,-.71,.06],[x+.59,-.76,.14]])
 textile(sock,1,2)
 oval(cream,x+.59,-.76,.14,.24,.307,.307)
 oval(blue,x-.07,-.539,-.012,.309,.32,.308)
 for(const [h,c] of [[.98,cream],[.84,red],[.73,cream],[.55,cream]]){
 make(new T.CylinderGeometry(.325,.325,h===.98?.21:.09,36),c,x-.01,h,0)
 }
 make(new T.CylinderGeometry(.255,.255,.02,36),black,x-.01,1.09,0)
 }
 g.rotation.set(.16,-.51,-.14);break
 case 1:{
 const hat=make(new T.SphereGeometry(1,48,20,0,tau,0,1.63),blue,0,-.29,0)
 hat.material.side=T.DoubleSide;textile(hat,3,1)
 oval(blue,0,-.38,.88,1.02,.072,.85)
 oval(brass,0,.708,0,.087,.055,.087)
 for(let j=0;j<6;j++){
 const a=(j+.5)*pi/3
 line(0x415879,.012,Array.from({length:15},(_,i)=>[Math.sin(a)*Math.sin(i*.115),Math.cos(i*.115)-.29,Math.cos(a)*Math.sin(i*.115)]))
 }
 disc(cream,.302,.044,0,.076,.95)
 disc(red,.26,.04,0,.076,.984)
 face(.4,0,.076,1.01,c=>{c.fillStyle='#fff5d5';c.font='bold 272px serif';c.textAlign='center';c.fillText('LR',256,354)})
 g.rotation.set(.28,-.85,.04);break
 }
 case 2:{
 panel(cream,[[-1.28,-.29],[-1.29,-.48],[-.99,-.58],[.87,-.58],[1.26,-.46],[1.34,-.32],[1.305,-.26]],.72,0,.07)
 panel(red,[[-1.21,-.26],[-1.16,.45],[-.84,.32],[-.65,.3],[-.45,.56],[.46,.04],[1.12,-.085],[1.205,-.24]],.67,0,.085)
 oval(ink,-.86,.403,0,.34,.105,.32)
 oval(red,.991,-.21,0,.387,.166,.421)
 oval(cream,1.15,-.353,0,.277,.15,.423)
 for(const z of [-.429,.429]){
 panel(cream,[[-1.17,.23],[-.68,.02],[-.4,.29],[.37,-.08],[-.37,-.24],[-1.16,-.15]],.02,z)
 panel(blue,[[-.91,-.12],[-.36,.06],[.35,-.19],[-.3,-.08]],.02,z*1.08)
 }
 for(let i=0;i<5;i++){
 let x=-.36+i*.175,y=.59-i*.098
 disc(steel,.055,.038,x+.08,y-.16,.43)
 line(cream,.036,[[x+.08,y-.16,-.46],[x,y,0],[x+.08,y-.16,.46]])
 }
 for(let j=0;j<14;j++)block(ink,.104,.063,.76,-1.06+j*.155,-.649,0,.018)
 g.rotation.set(.33,-.77,.04);break
 }
 case 3:{
 block(ink,2.38,1.43,.74,0,0,0,.135)
 block(steel,2.4,.36,.78,0,.54,0,.075)
 block(steel,2.38,.13,.76,0,-.655,0,.06)
 block(black,.5,1.1,.37,-.948,-.15,.297,.14)
 for(const x of [-.87,.91])make(new T.CylinderGeometry(.217,.22,.141,32),steel,x,.774,0)
 block(ink,.55,.237,.067,.78,.524,.396)
 block(0x40738a,.36,.138,.059,.76,.53,.44)
 block(steel,.52,.123,.45,.086,.766,0)
 for(const [z,r,c] of [[.45,.68,steel],[.56,.65,black],[.69,.632,ink],[.82,.641,steel],[.88,.604,black],[.93,.446,blue]])disc(c,r,.14,.08,-.06,z)
 rim(steel,.381,.016,.08,-.06,1.018)
 oval(0x102447,.08,-.06,1.008,.366,.366,.098)
 disc(black,.226,.03,.08,-.06,1.097)
 oval(0x4ab7db,-.063,.078,1.12,.091,.054,.014)
 face(1.13,.08,-.06,1.021,c=>{
 c.fillStyle='white';c.font='bold 30px sans-serif';c.translate(256,256);c.rotate(-1.19)
 for(const l of 'LR OPTICS   50 mm   1:1.8'){c.fillText(l,0,-211);c.rotate(.098)}
 })
 disc(red,.076,.05,-.65,.53,.418)
 g.rotation.set(.16,-.58,0);break
 }
 case 4:{
 for(const [r,w,c] of [[.99,.116,ink],[1.025,.034,steel]]){
 const arch=make(new T.TorusGeometry(r,w,14,54,pi),c,0,.066,c===steel?.104:0)
 arch.scale.z=1.94
 }
 for(const s of [-1,1]){
 block(steel,.12,.67,.193,s*.98,-.19,0)
 const cup=(c,x,r,d)=>{
 const a=disc(c,r,d,s*x,-.573,0);a.rotation.set(0,0,pi/2);a.scale.x=.88
 }
 cup(steel,1.069,.524,.185);cup(ink,1.18,.427,.071);cup(brass,1.219,.197,.025)
 cup(black,.909,.56,.165)
 const cushion=rim(ink,.434,.156,s*.75,-.573,0)
 cushion.rotation.y=pi/2;cushion.scale.x=.86
 block(ink,.264,.245,.31,s*.99,-.029,0)
 }
 g.rotation.set(.13,-.88,-.15);break
 }
 case 5:{
 block(0x663821,.72,2.73,.19,0,0,-.128,.085)
 for(const s of [-1,1]){
 block(brass,.85,.138,.27,0,s*.866,-.071,.06)
 for(const x of [-.292,.292]){
 block(brass,.14,.574,.256,x*1.25,s*.692,-.031,.057)
 for(let i=0;i<5;i++)block(0xd8ad77,.018,.052,.014,x,s*(.959+i*.084),-.029)
 }
 }
 disc(brass,.858,.27,0,0,.026)
 disc(ink,.773,.07,0,0,.183)
 rim(brass,.79,.056,0,0,.2)
 face(1.505,0,0,.222,c=>{
 c.translate(256,256)
 const grad=c.createRadialGradient(-60,-55,0,0,0,256)
 grad.addColorStop(0,'#2d637a');grad.addColorStop(1,'#021221')
 c.fillStyle=grad;c.beginPath();c.arc(0,0,254,0,tau);c.fill()
 c.textAlign='center';c.fillStyle='#ffe2a8'
 for(let i=0;i<60;i++){
 c.fillRect(-2,-241,4,i%5===0?21:8);c.rotate(pi/30)
 }
 c.font='bold 48px serif'
 for(let i of [12,3,6,9])c.fillText(i,197*Math.sin(i*pi/6),16-197*Math.cos(i*pi/6))
 c.font='bold 27px serif';c.fillText('AURORA',0,-93)
 c.font='17px sans-serif';c.fillText('AUTOMATIC',0,108)
 c.strokeStyle='#c69c61';c.beginPath();c.arc(0,0,222,0,tau);c.stroke()
 })
 for(let i=0;i<12;i++){
 const a=i*pi/6
 if(i%3)block(brass,.045,.147,.024,.57*Math.sin(a),.57*Math.cos(a),.24).rotation.z=-a
 }
 for(const [a,d] of [[-.95,.42],[1.08,.61],[2.5,.665]])block(a===2.5?red:brass,a===2.5?.012:.047,d,.023,d*.5*Math.sin(a),d*.5*Math.cos(a),.27).rotation.z=-a
 disc(brass,.06,.067,0,0,.281)
 block(brass,.127,.234,.18,.906,0,0)
 for(let i=-2;i<=2;i++)block(0x83562e,.018,.012,.19,.968,i*.04,0)
 g.rotation.z=-.29;break
 }
 case 6:
 rim(brass,.746,.104,0,-.31,0)
 for(const s of [-1,1]){
 line(brass,.066,[[s*.67,0,0],[s*.5,.259,0],[s*.31,.38,0],[s*.21,.48,0]])
 for(const t of [-1,1]){
 line(brass,.03,[[s*.15,.388,t*.117],[s*.31,.714,t*.26],[s*.274,.856,t*.24]])
 oval(brass,s*.27,.854,t*.24,.046,.046,.046)
 }
 }
 jewel(.756,.425);g.rotation.set(.24,.54,-.27);break
 case 7:jewel(.29,1.246);g.rotation.set(.42,0,-.21);break
 case 8:
 barrel(cream,.76,.62,1.56,0)
 barrel(0x482917,.69,.69,.02,.78)
 rim(cream,.42,.103,.75,.05,0)
 band(blue,.737,.09,.43);band(blue,.72,.035,.29)
 g.rotation.set(.32,-.35,0);break
 case 9:
 for(const s of [-1,1]){
 const x=s*.631
 disc(blue,.539,.075,x,0,0);rim(brass,.54,.04,x,0,.03)
 line(brass,.036,[[x*1.83,.16,0],[x*1.88,.15,-1],[x*1.82,-.11,-1.47]])
 line(steel,.018,[[x-.28,.12,.05],[x-.1,.28,.05],[x+.08,.31,.05]])
 }
 line(brass,.047,[[-.16,.19,0],[0,.25,0],[.16,.19,0]])
 g.rotation.set(.24,-.26,-.1);break
 case 10:
 block(0x913517,1.58,2.14,.42,0,0,0)
 block(cream,1.45,2.025,.34,.08,0,0)
 block(0x712019,.19,2.14,.46,-.72,0,0)
 for(const x of [-.5,.67])block(brass,.023,1.82,.017,x,0,.219)
 for(const y of [-.9,.9])block(brass,1.2,.024,.017,.09,y,.219)
 rim(brass,.37,.025,.08,.13,.23)
 label('DXB',.08,.12,.24,.68)
 g.rotation.y=-.45;break
 case 11:
 oval(0xce561b,0,0,0,1.05,1.05,1.05)
 for(const a of [0,pi/2])rim(ink,1.047,.024,0,0,0).rotation.y=a
 for(const y of [-.58,.58])rim(ink,.882,.021,0,y,0).rotation.x=pi/2
 g.rotation.z=.51;break
 case 12:
 barrel(ink,.31,.314,1.53,-.34)
 barrel(steel,.56,.312,.51,.66);band(red,.57,.115,.96)
 barrel(cream,.493,.49,.038,1.026)
 for(let i=0;i<6;i++)band(0x343a43,.32,.053,-.42-i*.113)
 block(red,.21,.23,.09,0,.11,.305)
 g.rotation.set(.6,0,-.52);break
 case 13:
 block(0xac521d,1.16,1.67,.17,0,-.19,0,.08)
 rim(ink,.357,.066,0,.91,0);disc(brass,.137,.04,0,.52,.096)
 block(cream,.913,.64,.04,0,-.28,.101)
 label('DXB',0,-.28,.13,.81,ink)
 g.rotation.z=.31;break
 case 14:
 block(0xc2456b,1.53,1.52,.71,0,-.22,0,.18)
 block(0xffb7ae,1.31,1.23,.73,0,-.22,0,.105)
 block(cream,.883,.72,.065,0,-.17,.368)
 label('ROSE',0,-.17,.41,.81,ink)
 barrel(brass,.213,.27,.25,.645)
 block(black,.79,.43,.54,0,.963,0,.12)
 g.rotation.y=-.33;break
 case 15:
 block(steel,1.2,2.39,.16,0,0,0,.079)
 block(black,1.165,2.35,.087,0,0,.061)
 face(2.24,0,0,.109,c=>{
 const d=c.createLinearGradient(0,0,256,512);d.addColorStop(0,'#ffb464');d.addColorStop(.46,'#984def');d.addColorStop(1,'#07204a')
 c.fillStyle=d;c.fillRect(135,0,242,512);c.fillStyle='#fff';c.font='bold 54px sans-serif';c.textAlign='center';c.fillText('09:41',256,121)
 })
 block(black,.33,.079,.019,0,1.028,.116)
 for(const x of [-.37,.03])for(const y of [.89,.48])disc(ink,.162,.09,x,y,-.101)
 g.rotation.set(.04,-.43,-.11);break
 case 16:
 disc(black,1.138,.061,0,0,0)
 for(let i=0;i<10;i++)rim(0x343946,.51+.061*i,.008,0,0,.031)
 disc(red,.433,.064,0,0,0);disc(brass,.076,.078,0,0,0)
 label('VINYL',0,.19,.04,.48)
 g.rotation.y=.35;break
 case 17:
 barrel(ink,.305,.19,1.54,-.411)
 band(brass,.315,.093,.303);oval(0x596071,0,.741,0,.508,.518,.508)
 for(let i=-5;i<=5;i++)band(ink,Math.sqrt(.26-(i*.083)**2),.019,.741+i*.083)
 block(steel,.121,.34,.044,0,-.104,.263)
 g.rotation.z=-.501;break
 case 18:
 for(const s of [-1,1]){
 const x=.54*s
 for(const [r,z,c,d] of [[.49,0,ink,1.44],[.514,.66,blue,.33],[.426,.825,0x29679b,.056],[.32,-.83,black,.53],[.22,.858,0x071325,.021]])disc(c,r,d,x,0,z)
 rim(steel,.446,.025,x,0,.859)
 }
 block(ink,.79,.282,.7,0,0,0)
 g.rotation.set(.51,-.47,.12);break
 case 19:
 block(ink,2.08,1.24,.232,0,0,0)
 block(blue,1.67,.969,.045,0,0,.127)
 label('PLAY',0,0,.155,.86)
 for(const s of [-1,1]){
 block(s<0?0x179bbe:red,.426,1.24,.28,1.12*s,0,0,.139)
 disc(black,.139,.129,1.12*s,-s*.229,.16)
 for(let i=0;i<4;i++)disc(ink,.052,.08,s*1.12+.107*Math.sin(i*pi/2),s*.23+.107*Math.cos(i*pi/2),.143)
 }
 g.rotation.z=.19;break
 case 20:
 for(const [y,r] of [[-.7,.57],[-.201,.445]])oval(0xa84615,0,y,0,r,r,.218)
 block(0x482217,.18,1.53,.129,0,.453,.124)
 block(0x753511,.262,.44,.126,0,1.19,.12)
 disc(ink,.163,.025,0,-.37,.228);rim(cream,.169,.012,0,-.37,.25)
 block(ink,.46,.086,.055,0,-.828,.217)
 for(let i=-2;i<=2;i++)block(steel,.009,2.03,.01,i*.031,.179,.251)
 for(let i=0;i<3;i++)block(brass,.39,.047,.049,0,1.06+i*.133,.115)
 g.rotation.z=-.56;break
 case 21:
 oval(blue,0,-.213,0,.79,.951,.79)
 barrel(blue,.32,.47,.74,.72);band(brass,.396,.121,1.11)
 barrel(black,.302,.3,.046,1.15);band(brass,.51,.12,-1)
 for(const s of [-1,1])rim(brass,.34,.054,.517*s,.51,0)
 for(const y of [-.4,-.23,-.06])band(brass,.794,.05,y)
 break
 case 22:
 barrel(brass,.802,.276,1.06,.412);band(brass,.86,.126,.976)
 barrel(brass,.173,.235,.719,-.438)
 for(const s of [-1,1])rim(brass,.413,.068,.773*s,.505,0)
 barrel(ink,.671,.735,.415,-.975);block(brass,.68,.283,.061,0,-.98,.705)
 label('N°1',0,-.98,.741,.497,black);break
 case 23:
 rim(brass,.264,.05,0,1.06,0)
 disc(brass,.94,.33,0,-.12,0);disc(cream,.821,.037,0,-.12,.176)
 for(let i=0;i<12;i++){
 let a=i*pi/6
 block(ink,.034,.14,.012,.691*Math.sin(a),-.12+.691*Math.cos(a),.21).rotation.z=-a
 }
 for(const s of [-1,1])block(black,.049,.52,.018,.194*s,.036,.23).rotation.z=-s*.91
 disc(brass,.066,.076,0,-.12,.24);g.rotation.z=-.24;break
 case 24:
 block(brass,1.33,2.23,.613,0,0,0,.131)
 label('GOLD',0,.35,.313,1.09,0x5c3007);label('999.9',0,-.23,.313,.814,0x683909)
 g.rotation.set(.25,.36,-.37);break
 case 25:
 for(let i=0;i<22;i++){
 const a=i*tau/22,r=.144+.034*(1-Math.cos(a))*.5
 oval(i===0?brass:0xffe6d3,.84*Math.sin(a),1.032*Math.cos(a),0,r,r,r)
 }
 g.rotation.y=-.31;break
 case 26:
 for(let i=-3;i<=3;i++){
 const h=1.13-Math.abs(i)*.27
 line(brass,.042,[[i*.332-.179,-.48,0],[i*.332,h-.35,.15],[i*.332+.179,-.48,0]])
 oval(red,i*.332,h-.35,.147,.117,.157,.102)
 }
 band(brass,1.168,.168,-.53);g.rotation.x=.21;break
 case 27:
 for(const s of [-1,1]){
 band(brass,.76,.146,s*1.055)
 barrel(0x61bbdb,s>0?.59:.054,s>0?.054:.59,.96,s*.48).material.transparent=true
 g.children.at(-1).material.opacity=.44
 }
 for(let i=0;i<3;i++)block(brass,.081,2,.081,.67*Math.sin(i*tau/3),0,.67*Math.cos(i*tau/3))
 barrel(0xeeb452,.17,.545,.59,-.645);barrel(brass,.028,.021,1.17,0)
 g.rotation.z=-.24;break
 case 28:
 oval(blue,0,-.17,0,.936,.936,.936)
 for(let i=0;i<3;i++)rim(brass,.933,.051,0,-.17,0).rotation.y=i*pi/3
 band(brass,.948,.17,-.17);oval(red,0,-.17,.957,.145,.145,.115)
 block(brass,.111,.52,.11,0,1.02,0);block(brass,.42,.095,.11,0,1.105,0);break
 case 29:
 barrel(brass,.991,.826,.49,-.41);band(brass,.899,.115,-.71)
 for(let i=0;i<10;i++){
 const a=i*tau/10,x=Math.sin(a),z=Math.cos(a)
 const spike=panel(brass,[[-.29,-.19],[0,.61],[.29,-.19]],.076,0)
 spike.rotation.y=a;spike.position.set(.946*x,0,.946*z)
 oval(brass,.946*x,.637,.946*z,.106,.106,.106)
 oval(i%2?blue:red,.94*x,-.37,.94*z,.117,.165,.117)
 }
 g.rotation.set(.22,0,-.14);break
 }
 return g
}
