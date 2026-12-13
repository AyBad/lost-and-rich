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
 }
 return g
}
