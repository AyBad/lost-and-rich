// Publish only the duelsV1 subtree when merging with existing rules.
const room="root.child('duelsV1').child($code)"
const field=(side,f)=>room+".child('"+side+"/"+f+"').val()"
const start=field('b','at'),created=field('a','at')
const member="auth != null && ("+field('a','id')+" === auth.uid || "+field('b','id')+" === auth.uid)"
const valid="auth != null && $code.matches(/^[A-Z2-9]{8}$/)"
const offset="("+start+" + 4000 + ($round === '0' ? 0 : ($round === '1' ? 22000 : 44000)))"
function seat(side){
 const extra=side==='a'?"": " && "+created+" != null && "+created+" + 300000 > now && "+field('a','id')+" !== auth.uid"
 return {
 '.write':valid+' && !data.exists() && newData.exists()'+extra,
 '.validate':"newData.hasChildren(['id','at','nick','roll'])",
 id:{'.read':member,'.validate':'newData.val() === auth.uid'},
 at:{'.read':valid,'.validate':'newData.val() === now'},
 nick:{'.read':member,'.validate':"newData.isString() && newData.val().length > 0 && newData.val().length <= 24"},
 roll:{'.validate':"newData.hasChildren(['0','1','2'])",$round:{
 '.read':member+' && '+start+' != null && now >= '+offset+' + 14000',
 '.validate':"$round.matches(/^[012]$/) && newData.isNumber() && newData.val() >= 0 && newData.val() < 1000000 && newData.val() % 1 === 0"
 }},'$other':{'.validate':false}
 }
}
const rules={duelsV1:{$code:{
 a:seat('a'),b:seat('b'),
 bids:{'.read':member,$round:{
 '.write':member+" && $round.matches(/^[012]$/) && "+start+" != null && now >= "+offset+" && now < "+offset+" + 14000 && newData.exists() && data.child('id').val() !== auth.uid",
 '.validate':"newData.hasChildren(['id','price'])",
 id:{'.validate':"newData.val() === auth.uid"},
 price:{'.validate':"newData.isNumber() && newData.val() <= 500 && newData.val() === (data.exists() ? data.val()+25 : 50)"},
 '$other':{'.validate':false}
 }}
}}}
require('fs').writeFileSync(__dirname+'/database.rules.json',JSON.stringify({rules},null,2)+'\n')
