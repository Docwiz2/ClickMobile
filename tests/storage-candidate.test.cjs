"use strict";const fs=require("node:fs"),path=require("node:path"),a=require("node:assert/strict"),C=require("../engine.js");const S=new Function(fs.readFileSync(path.join(__dirname,"..","storage-candidate.js"),"utf8")+"\nreturn CMStorage;")();let n=0;function ok(v){a(v);n++}const phone=C.fresh("phone"),tablet=C.fresh("tablet");phone.notes=["keep"];phone.privateTabs=["secret"];phone.privateActive=1;const raw=JSON.stringify({phone,tablet}),s=S.snapshot(raw,C);ok(s.phone.notes[0]==="keep");ok(s.phone.privateTabs[0]==="Start Page"&&s.phone.privateActive===0);ok(s.tablet.type==="tablet");ok(JSON.parse(raw).phone.privateTabs[0]==="secret");for(const bad of ["{","{}",JSON.stringify({phone:tablet,tablet:phone}),"x".repeat(4000001)]){let failed=false;try{S.snapshot(bad,C)}catch{failed=true}ok(failed)}
const V=new Function(fs.readFileSync(path.join(__dirname,"..","visual.js"),"utf8")+"\nreturn CMVisual;")();
const image=V.scene("Rear","0","1×");
function accept(fields){return S.snapshot(JSON.stringify({phone:{...C.fresh("phone"),...fields},tablet:C.fresh("tablet")}),C).phone}
function reject(fields){a.throws(()=>accept(fields),/Invalid|Duplicate|Unsupported|limit/i);n++}
const legacy=accept({photos:[{src:image,mode:"Photo",date:"2026-11-28"}],mailItems:[{subject:"Old",body:"Keep this",from:"IT"}],mailDrafts:[{subject:"Draft",body:"Legacy"}],folders:[{name:"Work",apps:["Mail","Calendar"]}],networkSaved:{"Training-Home":{ip:"DHCP",autoJoin:true}},appMinutes:{Notes:3},receivedMessages:[{from:"Alex",text:"Keep"}],clockAlarms:[{at:"07:30",on:true}]});
ok(legacy.photos.length===1&&legacy.mailItems.length===1&&legacy.mailDrafts.length===1&&legacy.receivedMessages.length===1);
ok(legacy.folders[0].apps.length===2&&legacy.networkSaved["Training-Home"].ip==="DHCP"&&legacy.appMinutes.Notes===3&&legacy.clockAlarms[0].on);
for(const fields of [
{notes:[null]},{reminders:[{}]},{mailInbox:[1]},{photos:[{src:image,mode:"Photo"}]},{recentlyDeletedPhotos:[{src:image,date:"2026-11-28",mode:"Photo",favorite:"yes"}]},
{files:[{name:42,src:image}]},{files:[{name:"Test",src:image,owner:"Unknown"}]},
{mailItems:[{subject:"Test",body:42,from:"IT"}]},{mailItems:[{subject:"Test",body:"Text",from:"IT",account:"Unknown"}]},
{mailItems:[{subject:"Test",body:"Text",from:"IT",attachment:{src:image}}]},{mailItems:[{subject:"Test",body:"Text",from:"IT",attachment:"name"}]},
{mailDrafts:[{subject:"Test"}]},{workDrafts:[{subject:"Test",body:"Text",recipient:{}}]},
{receivedMessages:[{from:42,text:"Test"}]},{folders:[{name:"Bad",apps:["Mail",2]}]},{folders:[{name:"Bad",apps:Array(201).fill("Mail")}]},
{clockAlarms:[{at:"24:00",on:true}]},{clockAlarms:[{at:"07:30",on:1}]},{networkSaved:{"Training-Home":{ip:42}}},{networkSaved:{"Training-Home":[]}},
{appMinutes:{Notes:-1}},{appMinutes:{Notes:"5"}},{appMinutes:JSON.parse('{"__proto__":4}')},{appMinutes:{["k".repeat(101)]:1}},
{folders:[{name:"x",apps:[],extra:{a:{b:{c:{d:{e:1}}}}}}]},{messages:["x".repeat(60001)]}])reject(fields);
const rawSparse=JSON.stringify({phone:{type:"phone",notes:["Legacy only"]},tablet:{type:"tablet"}});
ok(S.snapshot(rawSparse,C).phone.notes[0]==="Legacy only");
const embedded=C.fresh("phone");embedded.notes=["Embedded note"];ok(S.parseDeviceBackup(JSON.stringify(embedded),C,"phone").notes[0]==="Embedded note");
ok(accept({backup:JSON.stringify(embedded)}).backup.length>0);
a.throws(()=>accept({backup:"not-json"}));n++;
reject({backup:JSON.stringify({...embedded,backup:"nested"})});
reject({backup:JSON.stringify({...embedded,mailItems:[{subject:"Bad",body:0,from:"IT"}]})});
reject({backup:JSON.stringify(C.fresh("tablet"))});
a.throws(()=>S.validateRaw(JSON.stringify({schema:99,phone:C.fresh("phone"),tablet:C.fresh("tablet")}),C),/schema/);n++;
const h={peer:"tablet",kind:"Audio",direction:"Outgoing",outcome:"Completed",at:123};ok(accept({callHistory:[h]}).callHistory[0].at===123);reject({callHistory:[{...h,outcome:"bad"}]});reject({callHistory:[{...h,at:-1}]});reject({callHistory:Array(101).fill(h)});reject({callDirection:"Unknown"});const imageFixture=JSON.stringify({phone:{...C.fresh("phone"),photos:Array.from({length:200},()=>({src:image,date:"2026-11-28",mode:"Photo"}))},tablet:C.fresh("tablet")});const times=[];for(let i=0;i<20;i++){const start=performance.now();ok(S.validateRaw(imageFixture,C).phone.photos.length===200);times.push(performance.now()-start)}times.sort((a,b)=>a-b);console.log("Repeated-image validation p95 "+times[18].toFixed(2)+" ms");ok(!C.safeSvg("data:image/svg+xml,%3Cscript%3E%3C%2Fscript%3E"));ok(!C.safeSvg(image.replace(/%3C%2Fsvg%3E$/i,"%3Cscript%3E%3C%2Fscript%3E%3C%2Fsvg%3E")));ok(C.safeSvg(image));console.log(n+" storage migration schema assertions passed");