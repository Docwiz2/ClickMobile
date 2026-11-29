"use strict";
const frame=document.getElementById("sim"),result=document.getElementById("result");let count=0,started=false;
function run(){if(started)return;const w=frame.contentWindow,d=frame.contentDocument;if(!d||!d.getElementById("home"))return;started=true;
try{
function ok(v,m){if(!v)throw Error(m);count++}
function byId(id){const el=d.getElementById(id);if(!el)throw Error("Missing "+id);return el}
function click(name,root=byId("content")){const els=[...root.querySelectorAll("button")];const el=els.find(e=>!e.disabled&&(e.getAttribute("aria-label")===name||e.textContent.trim()===name||e.textContent.trim().startsWith(name)||(e.classList.contains("lab")&&e.textContent.includes(name))));if(!el)throw Error("Button not found: "+name);el.click()}
function stored(t="phone"){return JSON.parse(w.localStorage.getItem("clickmobile-v010"))[t]}
function home(){byId("home").click()}
function input(v){const el=byId("content").querySelector("input");if(!el)throw Error("Missing input");el.value=v;el.dispatchEvent(new w.Event("input",{bubbles:true}))}
ok(d.querySelector(".screen")&&!d.querySelector(".screen").classList.contains("light"),"dark default");
ok(w.getComputedStyle(d.querySelector(".device")).borderRadius!=="0px","device CSS loaded");
click("Wi-Fi connected",byId("labs"));click("Settings");click("Wi-Fi");click("Corporate-Secure");click("Configure DNS");click("Automatic");ok(stored().labDone,"DNS repaired");
home();click("Settings");click("Accessibility");const pref=byId("content").firstElementChild;click("Bold Text");ok(byId("content").firstElementChild===pref,"accessibility pane retained");click("Bold Text");home();click("Messages");input("Browser test message");click("Send");ok(stored("tablet").receivedMessages.some(x=>x.text==="Browser test message"),"cross device delivery");
home();click("Notes");const keyboard=byId("virtualKeyboard"),editor=byId("content").querySelectorAll("input")[1];editor.focus();ok(!keyboard.hidden,"text input opens keyboard");editor.value="A😀";editor.setSelectionRange(3,3);click("⌫",keyboard);ok(editor.value==="A","emoji backspace in real input");editor.value="abc";editor.setSelectionRange(1,2);click("⇧",keyboard);click("Z",keyboard);ok(editor.value==="aZc","selection and shift");editor.value="x".repeat(300);editor.setSelectionRange(300,300);click("a",keyboard);ok(editor.value.length===300,"virtual input respects limit");editor.dispatchEvent(new w.KeyboardEvent("keydown",{key:"Escape",bubbles:true,cancelable:true}));ok(keyboard.hidden&&byId("content").textContent.includes("New note"),"Escape dismisses keyboard without leaving app");
home();click("App Library");click("Reminders");const reminder=byId("content").querySelectorAll("input")[1],date=byId("content").querySelector('input[type="datetime-local"]');reminder.focus();ok(!keyboard.hidden,"reminder text keyboard");date.focus();ok(keyboard.hidden,"date field uses native host input");
home();click("Camera");click("◉  Capture photo");ok(stored().photos.at(-1).src.startsWith("data:image/svg+xml,"),"camera file");
home();click("Photos");ok(byId("content").querySelector("a[download]"),"image export available");
home();click("Safari");click("Tabs ");click("New Tab");ok(stored().safariTabs.length===2,"Safari tab");
byId("tablet").click();click("Settings");click("Multitasking & Gestures");click("Multitasking",byId("content").querySelector(".ios"));click("Windowed Apps",byId("content").querySelector(".ios"));byId("back").click();click("Open window workspace");click("Notes");click("Safari");ok(d.querySelectorAll(".virtualWindow").length===2,"two windows");const notesBefore=[...d.querySelectorAll(".virtualWindow")].find(x=>x.querySelector(".windowTitle").textContent.includes("Notes"));notesBefore.querySelectorAll("input")[1].value="Retain unsubmitted note";click("Tile");ok(d.querySelectorAll(".virtualWindow").length===2,"tile");ok([...d.querySelectorAll(".virtualWindow")].find(x=>x.querySelector(".windowTitle").textContent.includes("Notes")).querySelectorAll("input")[1].value==="Retain unsubmitted note","tile retains draft");
ok([...d.querySelectorAll(".virtualWindow")].every(e=>e.getBoundingClientRect().width>0),"windows rendered");const wins=[...d.querySelectorAll(".virtualWindow")],notes=wins.find(x=>x.querySelector(".windowTitle").textContent.includes("Notes")),safari=wins.find(x=>x.querySelector(".windowTitle").textContent.includes("Safari"));const notesBody=notes.querySelector(".windowContent");click("Tabs ",safari.querySelector(".windowContent"));ok(notes.isConnected&&notes.querySelector(".windowContent")===notesBody,"other window preserved");ok(safari.querySelector(".windowContent").textContent.includes("New Tab"),"window route updated");
result.textContent="PASS "+count+" browser assertions";
}catch(e){result.textContent="FAIL "+count+" "+e.message}
}
frame.addEventListener("load",run);if(frame.contentDocument?.readyState==="complete")run();
