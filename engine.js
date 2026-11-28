"use strict";
const CM = (function engine(){
"use strict";
const networks=["Training-Home","Corporate-Secure","Guest-WiFi"];
function fresh(type="phone"){return {type,wifi:true,network:"Training-Home",dns:"Automatic",ip:"DHCP",proxy:"Off",privateAddress:"Rotating",bluetooth:true,accessory:"",airplane:false,cellular:type==="phone",radio:"5G Auto",roaming:false,hotspot:false,vpn:false,vpnProfile:false,lowPower:false,charging:false,battery:76,limit:100,appearance:"Dark",wallpaper:"Blue",notifications:true,focus:false,rotationLock:false,brightness:70,faceTime:false,account:"",mailAccounts:[],messages:[],sent:[],photos:[],installed:[],cameraMode:"Photo",cameraGrid:false,cameraFormat:"High Efficiency",cameraVideo:"1080p HD at 30 fps",cameraPermission:true,micPermission:true,mailPush:true,safariPrivate:false,locked:false,offset:0,notes:[],lab:"",labDone:false};}
function connected(s){return (s.wifi&&networks.includes(s.network))||(!s.airplane&&s.cellular);}
function online(s){return connected(s)&&(!s.wifi||!s.network||s.dns!=="Broken");}
function act(s,k,v){switch(k){case "airplane":s.airplane=v;if(v){s.wifi=false;s.bluetooth=false;s.vpn=false;}else{s.wifi=true;s.bluetooth=true;}break;case "wifi":s.wifi=v;if(!v)s.vpn=false;break;case "bluetooth":s.bluetooth=v;if(!v)s.accessory="";break;case "vpn":s.vpn=Boolean(v&&s.vpnProfile&&online(s));break;case "network":s.network=networks.includes(v)?v:"";break;case "accessory":s.accessory=s.bluetooth?v:"";break;case "mailAdd":if(online(s)&&!s.mailAccounts.includes(v))s.mailAccounts.push(v);break;case "install":if(online(s)&&!s.installed.includes(v))s.installed.push(v);break;case "advance":s.offset+=15;s.battery=Math.max(0,Math.min(100,s.charging?Math.max(s.battery,Math.min(s.limit,s.battery+7)):s.battery-(s.lowPower?1:3)));if(!s.battery)s.locked=true;break;default:if(Object.hasOwn(s,k)&&!["type","mailAccounts","installed","messages","sent","photos","notes"].includes(k))s[k]=v;}return s;}
const labs=[
{id:"dns",title:"Wi-Fi connected, websites fail",level:"NETWORK · 01",hint:"Check Wi-Fi details and restore automatic DNS. Keep Wi-Fi connected.",setup:s=>{s.wifi=true;s.network="Corporate-Secure";s.dns="Broken";s.cellular=false;},pass:s=>s.wifi&&s.network==="Corporate-Secure"&&s.dns==="Automatic"&&online(s)},
{id:"mail",title:"Set up Microsoft 365 mail",level:"PRODUCTIVITY · 02",hint:"Go to Settings > Apps > Mail > Mail Accounts > Add Account. Choose Microsoft Exchange and complete the fictional sign-in.",setup:s=>{s.mailAccounts=[];s.dns="Automatic";s.wifi=true;s.network="Training-Home";},pass:s=>s.mailAccounts.includes("Microsoft Exchange")},
{id:"airpods",title:"Pair wireless headphones",level:"ACCESSORIES · 03",hint:"Enable Bluetooth and select the virtual AirPods.",setup:s=>{s.bluetooth=false;s.accessory="";},pass:s=>s.bluetooth&&s.accessory==="AirPods (Training)"},
{id:"vpn",title:"Configure work VPN",level:"ENTERPRISE · 04",hint:"Find VPN & Device Management in General. Add the training IKEv2 profile and connect.",setup:s=>{s.vpn=false;s.vpnProfile=false;s.wifi=true;s.network="Corporate-Secure";s.dns="Automatic";},pass:s=>s.vpnProfile&&s.vpn&&online(s)},
{id:"charge",title:"Set an 80% charge limit",level:"HARDWARE · 05",hint:"Open Battery, set the charge limit to 80%, connect the charger, then advance virtual time.",setup:s=>{s.battery=72;s.limit=100;s.charging=false;},pass:s=>s.limit===80&&s.charging&&s.battery===80}
];
return {fresh,act,online,connected,networks,labs};
})();
if(typeof module!=="undefined")module.exports=CM;
