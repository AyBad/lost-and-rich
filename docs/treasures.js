// Local coordinates: the face of each collectible points along +Z.
function collectible(T,n,part,box){
 const g=new T.Group(),ink=0x102039,cream=0xffefcf,red=0xfe3a24,gold=0xffb52a,blue=0x008edd,ice=0x49efff
 const block=(...a)=>box(g,...a)
 function ball(c,x,y,z,w,h=w,d=w){
 const o=part(g,new T.SphereGeometry(1,28,18),c,x,y,z)
 o.scale.set(w,h,d);return o
 }
 function circle(c,r,z,x=0,y=0){
 const o=part(g,new T.CylinderGeometry(r,r,.13,48),c,x,y,z)
 o.rotation.x=Math.PI/2;return o
 }
 function hoop(c,r,d,z,arc=Math.PI*2){
 return part(g,new T.TorusGeometry(r,d,14,64,arc),c,0,0,z)
 }
 function gem(y,s){
 for(const [a,b,h,dy] of [[.5,1,.43,.215],[1,0,1.05,-.525]]){
 const o=part(g,new T.CylinderGeometry(a*s,b*s,h*s,10),ice,0,y+dy*s,0)
 o.material.flatShading=true;o.material.emissive.set(0x005578)
 }
 }
 switch(n){
 case 0:
 for(const x of [-.49,.49]){
 block(red,.57,1.58,.44,x,.19,0,.2)
 block(cream,.97,.56,.52,x+.18,-.49,0,.23)
 block(cream,.65,.36,.53,x,.87,0,.09)
 block(blue,.66,.08,.54,x,.86,0)
 }
 break
 case 1:
 ball(blue,0,.05,0,.92,.82,.92)
 ball(ink,0,-.27,.64,1,.1,.87)
 ball(gold,0,.87,0,.12)
 circle(cream,.34,.872,0,.21)
 circle(red,.22,.955,0,.21)
 g.rotation.y=-.54;break
 case 2:
 block(cream,2.52,.38,1,0,-.49,0,.18)
 block(red,2.34,.68,.94,-.04,-.15,0,.29)
 block(ink,1,1.02,.92,-.65,.18,0,.23)
 for(let i=0;i<3;i++)block(cream,.13,.09,.91,-.14+i*.23,.47-i*.13,0).rotation.z=-.42
 block(gold,1.13,.14,.065,-.25,-.06,.49).rotation.z=.22
 g.rotation.y=-.35;break
 case 3:
 block(ink,2.35,1.44,.78,0,0,0,.2)
 block(cream,2.36,.41,.8,0,.42,0)
 block(gold,.42,.2,.4,-.76,.78,0)
 block(ink,.7,.27,.54,.15,.78,0)
 for(const [i,c] of [gold,ink,blue,ink].entries())circle(c,.66-i*.112,.45+i*.115)
 ball(ice,-.095,.12,.89,.075)
 circle(red,.09,.41,-.88,.12);g.rotation.y=-.23;break
 case 4:
 hoop(ink,.94,.156,0,Math.PI)
 hoop(gold,.95,.05,.15,Math.PI)
 for(const s of [-1,1]){
 block(gold,.21,.76,.23,s*.94,-.25,0)
 block(ink,.53,1.08,.91,s*.84,-.63,0,.23)
 block(red,.16,.71,.72,s*1.12,-.63,0)
 }
 g.rotation.y=-.37;break
 case 5:
 block(0x732f1e,.8,2.71,.22,0,0,-.18,.1)
 for(const y of [-1,1])block(gold,.89,.13,.3,0,y,0)
 circle(gold,.85,0);circle(0x062b42,.73,.083)
 hoop(gold,.76,.048,.118)
 hoop(gold,.43,.009,.155)
 for(let i=0;i<60;i++){
 const a=i*Math.PI/30
 block(cream,.011,.035,.01,.685*Math.sin(a),.685*Math.cos(a),.16).rotation.z=-a
 }
 circle(ink,.14,.118,0,-.23)
 const needle=block(red,.018,.64,.018,-.14,-.245,.24);needle.rotation.z=-.53
 for(const y of [-1.17,1.17])for(const x of [-.31,.31])block(gold,.018,.26,.018,x,y,-.063)
 for(let i=0;i<12;i++){
 let a=i*Math.PI/6
 block(gold,.052,.134,.04,.6*Math.sin(a),.6*Math.cos(a),.175).rotation.z=-a
 }
 for(const a of [-1,1])block(cream,.047,.51,.04,.19*a,.15,.21).rotation.z=-a*.91
 circle(gold,.072,.217);block(gold,.17,.24,.18,.88,0,0)
 g.rotation.z=-.29;break
 case 6:
 hoop(gold,.74,.147,0).position.y=-.3
 gem(.94,.56);g.rotation.y=.35;g.rotation.z=-.26;break
 case 7:gem(.31,1.29);break
 }
 return g
}
