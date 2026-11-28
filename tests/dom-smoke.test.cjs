"use strict";
// Minimal synthetic DOM for event wiring. Does not verify rendering, CSS or real browser behavior.
const fs=require("node:fs"),path=require("node:path"),C=require("../engine.js");
const root=path.join(__dirname,".."),app=fs.readFileSync(path.join(root,"app.js"),"utf8"),html=fs.readFileSync(path.join(root,"index.html"),"utf8"),visual=fs.readFileSync(path.join(root,"visual.js"),"utf8");const CMVisual=new Function(visual+"\nreturn CMVisual;")();
class El{
constructor(tag="div"){this.tag=tag;this.children=[];this.listeners={};this.attrs={};this.dataset={};this.className="";this.text="";this.value="";this.hidden=false;this.disabled=false;this.classList={add:x=>this.className+=" "+x};this.style={}}
append(...nodes){this.children.push(...nodes)}
replaceChildren(...nodes){this.children=nodes;this.text=""}
set textContent(v){this.text=String(v);this.children=[]}
get textContent(){return this.text+this.children.map(x=>x.textContent).join("")}
setAttribute(k,v){this.attrs[k]=v}
addEventListener(k,v){this.listeners[k]=v}
click(){if(this.disabled)throw Error("disabled");this.listeners.click?.()}
}
const ids=Object.fromEntries([...html.matchAll(/id="([^"]+)"/g)].map(m=>[m[1],new El("id")])),stored={};
const document={getElementById:id=>ids[id]||null,createElement:tag=>new El(tag)};
let writeCount=0;const localStorage={getItem:k=>stored[k]||null,setItem:(k,v)=>{writeCount++;stored[k]=v}};
const window={confirm:()=>true},navigator={},location={protocol:"http:"};let tickCallback=null;
// Evaluate only the project's checked-in app source within the test harness, not user input.
new Function("CM","CMVisual","document","localStorage","window","navigator","location","setInterval",app)(C,CMVisual,document,localStorage,window,navigator,location,fn=>{tickCallback=fn;return 0});
let n=0;function ok(v,m){if(!v)throw Error(m);n++}
function all(el){return [el,...el.children.flatMap(all)]}
function click(prefix,root=ids.content){const b=all(root).find(x=>x.tag==="button"&&!x.disabled&&(x.className==="appbutton"?x.children.at(-1)?.textContent===prefix:x.className.startsWith("lab")?x.textContent.includes(prefix):x.textContent.startsWith(prefix)));if(!b)throw Error("Not found: "+prefix+" in "+root.textContent.slice(0,500));b.click()}
function st(){return JSON.parse(stored["clickmobile-v010"]).phone}
const initialStatus=ids.status.children[0],initialLab=ids.labs.children[0],initialDiagnostic=ids.diagnostics.children[0];tickCallback();ok(ids.status.children[0]===initialStatus,"unchanged clock tick retains status nodes");click("Settings");ok(ids.labs.children[0]===initialLab,"unchanged academy retains nodes");ok(ids.diagnostics.children[0]===initialDiagnostic,"unchanged inspector retains nodes");ids.home.click();
click("Wi-Fi connected",ids.labs);ok(st().dns==="Broken","fault loaded");click("Settings");click("Wi-Fi");click("Corporate-Secure");click("Configure DNS");click("Automatic");ok(st().dns==="Automatic"&&st().labDone,"DNS lab UI resolves");
click("Hotel Wi-Fi",ids.labs);click("Safari");click("Accept fictional guest terms");ok(st().captiveAccepted&&st().labDone,"portal");
click("Enroll a personal",ids.labs);click("App Store");click("Company Portal");click("Company Portal");click("Sign in as training");click("Approve simulated MFA");click("Begin · Download");click("Open Settings to install");click("Install");ok(st().enrolled,"installed");ids.back.click();click("Complete device registration");click("Resolve passcode requirement");click("Training passcode");ok(st().registered&&st().passcode&&st().labDone,"enrollment resolves");ids.home.click();click("Wallet");click("Add training debit");click("Pay virtual merchant");ok(st().payments.length===1,"wallet");
ids.home.click();ids.control.click();click("Wi-Fi ·");ok(st().wifi&&st().wifiPaused,"cc disconnected");
ids.tablet.click();click("Settings");ok(!ids.content.textContent.includes("Cellular"),"wifi tablet excludes cellular");
ids.phone.click();ids.home.click();click("Messages");function allInputs(){return all(ids.content).filter(x=>x.tag==="input")}allInputs()[0].value="Offline message";click("Send");ok(!JSON.parse(stored["clickmobile-v010"]).tablet.receivedMessages.length,"offline delivery blocked");ids.restart.click();ids.home.click();click("Messages");allInputs()[0].value="Virtual hello";click("Send");ok(JSON.parse(stored["clickmobile-v010"]).tablet.receivedMessages.some(m=>m.text==="Virtual hello"),"cross-device message");
ids.home.click();click("Camera");click("◉  Capture photo");ok(st().photos.length>0&&st().photos.at(-1).src.startsWith("data:image/svg+xml,"),"virtual image created");
ids.home.click();click("Photos");click("Save to Files");ok(st().files.length>0,"file saved");
ids.home.click();click("Safari");click("Tabs ");click("New Tab");ok(st().safariTabs.length===2,"new browser tab");
click("Personal");click("Work");click("Tabs ");click("New Tab");ok(st().tabsWork.length===2,"work tab created");
ids.tablet.click();ids.home.click();click("Settings");click("Multitasking & Gestures");let pane=all(ids.content).find(x=>x.className==="ios");click("Multitasking",pane);pane=all(ids.content).find(x=>x.className==="ios");click("Windowed Apps",pane);ids.back.click();click("Open window workspace");click("Notes");click("Safari");ok(all(ids.content).filter(x=>x.className==="virtualWindow").length===2,"two iPad windows");click("Tile");ok(all(ids.content).filter(x=>x.className==="virtualWindow").length===2,"tile retains both windows");

ids.phone.click();ids.home.click();click("App Library");click("Home");ok(ids.content.textContent.includes("Living Room Light"),"smart home route");click("Living Room Light");ok(st().homeLights,"smart home switch");ids.home.click();ids.power.click();ok(st().locked,"lock");ids.power.click();ok(ids.content.textContent.includes("Enter Passcode"),"passcode required");for(const key of ["1","2","3","4","5","6"])click(key);ok(!st().locked,"unlock via keypad");
ids.home.click();click("Clock");click("Timer");allInputs()[0].value="5";click("Start");ok(st().timerEnd>0,"timer starts");click("Cancel timer");ok(st().timerEnd===0,"timer cancelled");
ids.home.click();ids.admin.click();ok(!ids.adminOverlay.hidden,"admin overlay opens");click("Enable Managed Lost Mode",ids.adminOverlay);ok(!st().remoteLost,"unsupervised lost mode blocked");click("Close",ids.adminOverlay);

ids.home.click();click("App Store");click("Teams");click("Teams");ok(ids.content.textContent.includes("IT Support · Work chat"),"Teams route exists");allInputs()[0].value="Corporate test";click("Send");ok(st().workMessages.includes("Corporate test"),"Teams stores work chat");ok(!st().messages.includes("Corporate test"),"personal messages isolated");
ids.home.click();click("Photos");click("Share");click("Send to other device");ok(JSON.parse(stored["clickmobile-v010"]).tablet.files.some(f=>f.name==="Training photo.svg"),"AirDrop transfers file");
ids.home.click();click("Settings");click("Privacy & Security");click("App Permissions");click("Camera");click("Ask");ids.home.click();click("Camera");ok(ids.content.textContent.includes("Allow Camera"),"camera consent prompt");click("Don’t Allow");ok(st().permissionCamera==="Deny","camera consent denial");ids.home.click();

ids.home.click();click("App Store");click("Outlook");click("Outlook");click("Add work mailbox");click("Compose");allInputs()[0].value="Work draft";allInputs()[1].value="Corporate only";click("Save draft");ok(st().workDrafts.some(m=>m.subject==="Work draft"),"Outlook launched from store retains work context");ok(!st().mailDrafts.some(m=>m.subject==="Work draft"),"work draft excluded from native mail");ids.home.click();click("Mail");click("Compose");allInputs()[0].value="Personal draft";allInputs()[1].value="Personal only";click("Save draft");ok(st().mailDrafts.some(m=>m.subject==="Personal draft"),"native Mail personal draft");ok(!st().workDrafts.some(m=>m.subject==="Personal draft"),"personal draft excluded from Outlook");
ids.admin.click();click("Selective work wipe",ids.adminOverlay);ok(!st().workDrafts.length&&st().mailDrafts.some(m=>m.subject==="Personal draft"),"admin selective wipe preserves personal draft");click("Close",ids.adminOverlay);

ids.home.click();click("Settings");click("General");click("About");click("Training model");click("iPhone 18 Pro Max");ok(st().deviceModel==="iPhone 18 Pro Max"&&ids.device.className.includes("phoneMax"),"phone model applied");ids.home.click();click("Clock");click("Timer");allInputs()[0].value="1";click("Start");ok(ids.island.className.includes("islandActive"),"live timer island");ids.home.click();ids.island.click();ok(ids.content.textContent.includes("remaining"),"island opens timer");click("Cancel timer");ok(!ids.island.className.includes("islandActive"),"island ends with timer");

ids.home.click();ids.workflows.click();click("Pair Apple Watch");ok(ids.content.textContent.includes("Step 1 of 4"),"workflow first screen");click("Erase iPhone");ok(ids.content.textContent.includes("Keep iPhone"),"workflow rejects incorrect action");click("Start pairing");click("Scan watch animation");click("Set up as new watch");click("Finish setup");ok(st().watchLinked&&st().trainingFlows.includes("watch"),"pairing outcome persists");ids.home.click();click("Settings");click("Wi-Fi");click("Enterprise-8021X");ok(ids.content.textContent.includes("802.1X"),"enterprise authentication screen");click("Trust training server CA");click("Install fictional client identity");click("Authenticate");ok(st().eapAuth&&st().network==="Enterprise-8021X","enterprise authentication succeeds");

ids.home.click();click("Photos");click("Edit");click("Mono");click("Square");click("Exposure +1");click("Done");ok(st().photos[0].style==="Mono"&&st().photos[0].crop==="Square","photo edit saved");ok(decodeURIComponent(st().photos[0].src).includes('viewBox="80 0 480 480"'),"export reflects edited crop");
ids.home.click();click("Settings");click("Battery");click("Inject thermal condition");click("Temperature Warning");ok(ids.content.textContent.includes("needs to cool down"),"thermal warning screen");click("Allow device to cool");ok(st().thermalState==="Normal","thermal recovery");
ids.home.click();click("Settings");click("Accessibility");const beforeAccess=ids.content.children[0];const beforeBold=st().boldText;click("Bold Text");ok(ids.content.children[0]===beforeAccess&&st().boldText!==beforeBold,"style toggle retains settings pane");ids.home.click();click("Settings");click("Display & Brightness");click("Brightness");const beforeBrightness=ids.content.children[0];click("50");ok(ids.content.children[0]===beforeBrightness&&st().brightness===50,"style choice retains pane");const writes=writeCount;click("50");ok(writeCount===writes,"identical state not written twice");
const beforeBenchmark=JSON.stringify(stored);new Function("CM","CMVisual","document","localStorage","window","navigator","location","setInterval",app)(C,CMVisual,document,localStorage,window,navigator,{protocol:"http:",search:"?benchmark=1"},()=>0);ids.home.click();click("Settings");click("Wi-Fi");click("Wi-Fi");ok(JSON.stringify(stored)===beforeBenchmark,"benchmark never writes saved training state");console.log(n+" synthetic DOM assertions passed");
