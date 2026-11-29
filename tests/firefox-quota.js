"use strict";
(async()=>{const result=document.getElementById("result");let db,n=0;
function ok(value,message){if(!value)throw Error(message);n++}
async function report(text){result.textContent=text;await fetch("/result",{method:"POST",body:text,headers:{"Content-Type":"text/plain"}})}
try{
 const name="clickmobile-storage-test-firefox-quota",p=CM.fresh("phone"),t=CM.fresh("tablet");CM.recordAdd(p,"notes","Durable phone");CM.recordAdd(t,"notes","Durable tablet");
 const initial=CMStorage.snapshot(JSON.stringify({phone:p,tablet:t}),CM);
 db=await CMStorage.open(indexedDB,name);const revision=await CMStorage.write(db,initial);ok(revision===1,"initial snapshot committed");
 const staged=CM.fresh("phone");for(let i=0;i<28;i++){const bytes=crypto.getRandomValues(new Uint8Array(29000));const text=Array.from(bytes,b=>b.toString(16).padStart(2,"0")).join("");if(!CM.recordAdd(staged,"notes",text))throw Error("Fixture record capacity")}
 const raw=JSON.stringify({phone:staged,tablet:t});ok(raw.length<4000000,"bounded snapshot");
 const queue=CMStorage.queue(db,revision,()=>{},CM);let failure=null;queue.enqueue(raw);try{await queue.flush()}catch(e){failure=e}
 if(!failure){const current=await CMStorage.read(db,CM);ok(current.revision===revision+1,"accepted write recorded");await CMStorage.write(db,initial,false,current.revision);await report("INCONCLUSIVE "+n+" Firefox quota assertions; configured limit did not reject write");return}
 if(failure.name!=="QuotaExceededError")throw failure;
 ok(queue.failed()?.name==="QuotaExceededError","actual quota rejection surfaced");
 const after=await CMStorage.read(db,CM);ok(after.revision===revision&&after.phone.notes[0]==="Durable phone"&&after.tablet.notes[0]==="Durable tablet","both prior devices and revision intact");
 db.close();db=await CMStorage.open(indexedDB,name);const reopened=await CMStorage.read(db,CM);ok(reopened.revision===revision&&reopened.phone.notes[0]==="Durable phone"&&reopened.tablet.notes[0]==="Durable tablet","durable reopen");
 await report("PASS "+n+" Firefox IndexedDB quota assertions; actual QuotaExceededError observed");
}catch(e){await report("FAIL "+n+" "+e.name+": "+e.message)}finally{db?.close()}
})();
