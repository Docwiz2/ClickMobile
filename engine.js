"use strict";
const CM = (function engine(){
"use strict";
const networks=["Training-Home","Corporate-Secure","Guest-WiFi","Hotel-WiFi"],catalog=["Outlook","Teams","Company Portal","Authenticator","OneDrive"];
const profiles=Object.fromEntries(networks.map((n,i)=>{const a=["192.168.1","192.168.10","10.20.0","10.30.0"][i];return[n,{ip:a+".105",mask:"255.255.255.0",router:a+".1",dns:a+".1",secure:i<2}]}));
function fresh(type="phone"){return {type,wifi:true,network:"Training-Home",dns:"Automatic",ip:"DHCP",proxy:"Off",privateAddress:"Fixed",bluetooth:true,accessory:"",airplane:false,cellular:type==="phone",radio:"5G Auto",roaming:false,hotspot:false,vpn:false,vpnProfile:false,lowPower:false,charging:false,battery:76,limit:100,appearance:"Dark",wallpaper:"Blue",notifications:true,focus:false,rotationLock:false,brightness:70,faceTime:false,account:"",mailAccounts:[],messages:[],sent:[],photos:[],installed:[],cameraMode:"Photo",cameraGrid:false,cameraFormat:"High Efficiency",cameraVideo:"1080p HD at 30 fps",cameraPermission:true,micPermission:true,mailPush:true,safariPrivate:false,locked:false,offset:0,notes:[],lab:"",labDone:false,wifiPaused:false,btPaused:false,airplaneWifi:false,airplaneBT:false,known:["Training-Home"],autoJoin:true,manualIP:"192.168.1.105",manualMask:"255.255.255.0",manualRouter:"192.168.1.1",manualDNS:"192.168.1.1",proxyHost:"proxy.example.test",proxyPort:"8080",dhcpFault:false,captiveAccepted:false,signal:"Strong",dataMode:"Standard",esim:true,vpnServer:"vpn.example.test",vpnRemote:"vpn.example.test",vpnAuth:"Certificate",certValid:true,managedVPN:false,workSigned:false,mfa:false,profileDownloaded:false,enrolled:false,registered:false,passcode:false,policyRequired:false,policyPasscode:true,policyCertificate:true,appProtected:false,workToken:true,deviceName:type==="phone"?"Training iPhone":"Training iPad",clock24:false,safariHistory:[],contacts:["Alex Morgan","IT Help Desk"],events:[],reminders:[],paymentCard:false,payments:[],airpodsMode:"Noise Cancellation",airpodsBattery:85,airpodsMic:"Automatic",airpodsSpatial:false,mailSignature:"Sent from ClickMobile",mailFetch:"Automatically",mailPreview:"2 Lines"}}
function validIP(x){return typeof x==="string"&&/^(0|[1-9]\d{0,2})(\.(0|[1-9]\d{0,2})){3}$/.test(x)&&x.split(".").every(n=>+n<=255)}
function num(x){return x.split(".").reduce((a,b)=>((a<<8)|+b)>>>0,0)}
function maskOK(x){if(!validIP(x))return false;const b=(~num(x))>>>0;return b!==0xffffffff&&(b&(b+1))===0}
function wifiLink(s){return s.wifi&&!s.wifiPaused&&networks.includes(s.network)&&s.signal!=="None"}
function cellLink(s){return s.type==="phone"&&s.esim&&s.cellular&&!s.airplane&&s.signal!=="None"}
function connected(s){return wifiLink(s)||cellLink(s)}
function config(s){const p=profiles[s.network];if(!p)return {ip:"—",mask:"—",router:"—",dns:"—"};return {ip:s.ip==="Manual"?s.manualIP:s.dhcpFault?"169.254.32.8":p.ip,mask:s.ip==="Manual"?s.manualMask:s.dhcpFault?"255.255.0.0":p.mask,router:s.ip==="Manual"?s.manualRouter:s.dhcpFault?"—":p.router,dns:s.dns==="Manual"?s.manualDNS:s.dns==="Broken"?"192.0.2.53":p.dns}}
function failure(s){if(!connected(s))return "No network connection";if(!wifiLink(s))return "";const p=profiles[s.network],c=config(s);if(s.ip!=="Manual"&&s.dhcpFault)return "DHCP lease failed";if(!validIP(c.ip)||!validIP(c.router)||!maskOK(c.mask)||((num(c.ip)&num(c.mask))!==(num(c.router)&num(c.mask)))||c.router!==p.router)return "Invalid IP address or gateway";if(s.network==="Hotel-WiFi"&&!s.captiveAccepted)return "Captive portal sign-in required";if(s.dns==="Broken"||(s.dns==="Manual"&&![p.dns,"1.1.1.1","8.8.8.8"].includes(s.manualDNS)))return "DNS lookup failed";if(s.proxy==="Manual"&&(s.proxyHost!=="proxy.example.test"||s.proxyPort!=="8080"))return "Proxy connection failed";return ""}
function online(s){return !failure(s)}
function compliance(s){return s.enrolled&&s.registered&&(!s.policyPasscode||s.passcode)&&(!s.policyCertificate||s.certValid)}
function workAccess(s){if(!online(s))return failure(s);if(!s.workSigned)return "Sign in to the work account";if(!s.mfa)return "MFA approval required";if(!s.workToken)return "Session expired — sign in again";if(s.policyRequired&&!compliance(s)&&!s.appProtected)return "Conditional Access: device not compliant";return ""}
function vpnError(s){if(!online(s))return failure(s);if(!s.vpnProfile)return "VPN profile missing";if(s.vpnServer!=="vpn.example.test"||s.vpnRemote!=="vpn.example.test")return "Server or remote ID incorrect";if(s.vpnAuth==="Certificate"&&!s.certValid)return "Certificate expired or untrusted";return ""}
function act(s,k,v){switch(k){
case "airplane":s.airplane=!!v;if(v){s.wifi=s.airplaneWifi;s.bluetooth=s.airplaneBT;s.wifiPaused=false;s.btPaused=false;s.vpn=false;if(!s.bluetooth)s.accessory=""}else{s.wifi=true;s.bluetooth=true;s.wifiPaused=false;s.btPaused=false}break;
case "wifi":s.wifi=!!v;s.wifiPaused=false;if(s.airplane)s.airplaneWifi=s.wifi;break;
case "bluetooth":s.bluetooth=!!v;s.btPaused=false;if(s.airplane)s.airplaneBT=s.bluetooth;if(!v)s.accessory="";break;
case "ccWifi":if(!s.wifi){s.wifi=true;s.wifiPaused=false}else s.wifiPaused=!s.wifiPaused;break;
case "ccBT":if(!s.bluetooth){s.bluetooth=true;s.btPaused=false}else s.btPaused=!s.btPaused;if(s.btPaused)s.accessory="";break;
case "reconnect":s.wifiPaused=false;s.btPaused=false;break;
case "network":if(networks.includes(v)){s.network=v;s.wifi=true;s.wifiPaused=false;s.captiveAccepted=false;s.dhcpFault=false;s.ip="DHCP";s.dns="Automatic";s.proxy="Off";s.privateAddress=profiles[v].secure?"Fixed":"Rotating";if(!s.known.includes(v))s.known.push(v)}else{s.known=s.known.filter(x=>x!==s.network);s.network=""}break;
case "renew":s.dhcpFault=false;break;
case "resetNetwork":Object.assign(s,{wifi:true,wifiPaused:false,network:"",known:[],dns:"Automatic",ip:"DHCP",proxy:"Off",dhcpFault:false,captiveAccepted:false,autoJoin:true,vpn:false,vpnProfile:s.managedVPN});break;
case "vpn":s.vpn=Boolean(v&&!vpnError(s));break;
case "accessory":s.accessory=s.bluetooth&&!s.btPaused?v:"";break;
case "mailAdd":if(online(s)&&!s.mailAccounts.includes(v))s.mailAccounts.push(v);break;
case "install":if(online(s)&&catalog.includes(v)&&!s.installed.includes(v))s.installed.push(v);break;
case "workSignIn":if(online(s)){s.workSigned=true;s.workToken=true;s.mfa=false}break;
case "approveMFA":if(s.workSigned&&online(s))s.mfa=true;break;
case "downloadProfile":if(s.workSigned&&s.mfa&&online(s))s.profileDownloaded=true;break;
case "enroll":if(s.profileDownloaded&&s.workSigned&&s.mfa&&online(s)){s.enrolled=true;s.profileDownloaded=false;s.policyRequired=true}break;
case "register":if(s.enrolled&&online(s)&&s.mfa)s.registered=true;break;
case "protectApps":if(s.workSigned&&s.mfa&&online(s))s.appProtected=true;break;
case "retire":Object.assign(s,{enrolled:false,registered:false,profileDownloaded:false,appProtected:false,workSigned:false,mfa:false,workToken:false,managedVPN:false,vpn:false,vpnProfile:false});s.mailAccounts=s.mailAccounts.filter(x=>x!=="Microsoft Exchange");break;
case "pay":if(s.paymentCard&&s.passcode&&s.type==="phone")s.payments.push("Training Cafe · $4.50");break;
case "advance":s.offset+=15;s.battery=Math.max(0,Math.min(100,s.charging?Math.max(s.battery,Math.min(s.limit,s.battery+7)):s.battery-(s.lowPower?1:3)));if(!s.battery)s.locked=true;break;
default:if(Object.hasOwn(s,k)&&typeof s[k]===typeof v&&!Array.isArray(s[k])&&k!=="type")s[k]=v;
}if(s.vpn&&vpnError(s))s.vpn=false;return s}
const labs=[
{id:"dns",title:"Wi-Fi connected, websites fail",level:"NETWORK · 01",hint:"Check Wi-Fi details and restore automatic DNS. Keep Wi-Fi connected.",setup:s=>{act(s,"network","Corporate-Secure");s.dns="Broken";s.cellular=false},pass:s=>wifiLink(s)&&s.network==="Corporate-Secure"&&s.dns==="Automatic"&&online(s)},
{id:"mail",title:"Set up Microsoft 365 mail",level:"PRODUCTIVITY · 02",hint:"Settings > Apps > Mail > Mail Accounts > Add Account > Microsoft Exchange.",setup:s=>{s.mailAccounts=[];act(s,"network","Training-Home")},pass:s=>s.mailAccounts.includes("Microsoft Exchange")},
{id:"airpods",title:"Pair wireless headphones",level:"ACCESSORIES · 03",hint:"Enable Bluetooth and select virtual AirPods.",setup:s=>{s.bluetooth=false;s.btPaused=false;s.accessory=""},pass:s=>s.bluetooth&&s.accessory==="AirPods (Training)"},
{id:"vpn",title:"Configure work VPN",level:"ENTERPRISE · 04",hint:"General > VPN & Device Management > VPN. Save a training IKEv2 profile and connect.",setup:s=>{s.vpn=false;s.vpnProfile=false;act(s,"network","Corporate-Secure");s.certValid=true;s.vpnServer="vpn.example.test";s.vpnRemote="vpn.example.test"},pass:s=>s.vpnProfile&&s.vpn&&online(s)},
{id:"charge",title:"Set an 80% charge limit",level:"HARDWARE · 05",hint:"Battery > Charging. Set 80%, connect charger, advance time.",setup:s=>{s.battery=72;s.limit=100;s.charging=false},pass:s=>s.limit===80&&s.charging&&s.battery===80},
{id:"dhcp",title:"Connected but self-assigned IP",level:"NETWORK · 06",hint:"Inspect the IP address. Renew the lease in Network Details.",setup:s=>{act(s,"network","Corporate-Secure");s.dhcpFault=true;s.cellular=false},pass:s=>wifiLink(s)&&!s.dhcpFault&&online(s)},
{id:"portal",title:"Hotel Wi-Fi needs sign-in",level:"NETWORK · 07",hint:"Open Safari and complete the fictional captive portal.",setup:s=>{act(s,"network","Hotel-WiFi");s.cellular=false},pass:s=>wifiLink(s)&&s.network==="Hotel-WiFi"&&s.captiveAccepted&&online(s)},
{id:"mdm",title:"Enroll a personal device for work",level:"ENTERPRISE · 08",hint:"Install Company Portal, sign in, approve MFA, download and install profile in Settings, register device, satisfy compliance.",setup:s=>{act(s,"network","Training-Home");act(s,"retire");s.policyRequired=true;s.policyPasscode=true;s.policyCertificate=true;s.certValid=true;s.passcode=false},pass:s=>compliance(s)&&!workAccess(s)},
{id:"cert",title:"VPN certificate expired",level:"ENTERPRISE · 09",hint:"General > VPN & Device Management > Training Certificates. Renew fictional certificate and reconnect VPN.",setup:s=>{act(s,"network","Corporate-Secure");s.vpnProfile=true;s.vpn=false;s.vpnAuth="Certificate";s.certValid=false;s.vpnServer="vpn.example.test";s.vpnRemote="vpn.example.test"},pass:s=>s.certValid&&s.vpn},
{id:"camera",title:"FaceTime cannot access camera",level:"COMMUNICATION · 10",hint:"Privacy & Security: allow camera access.",setup:s=>{act(s,"network","Training-Home");s.faceTime=true;s.cameraPermission=false;s.micPermission=true},pass:s=>s.faceTime&&s.cameraPermission&&s.micPermission&&online(s)},
{id:"proxy",title:"Invalid corporate proxy",level:"NETWORK · 11",hint:"Wi-Fi Network Details > Configure Proxy. Restore Off or valid training settings.",setup:s=>{act(s,"network","Corporate-Secure");s.proxy="Manual";s.proxyHost="bad.example.test";s.cellular=false},pass:s=>wifiLink(s)&&online(s)},
{id:"token",title:"Outlook keeps asking to sign in",level:"ENTERPRISE · 12",hint:"Company Portal: renew fictional sign-in and approve MFA.",setup:s=>{act(s,"network","Training-Home");s.installed=[...new Set([...s.installed,"Company Portal","Outlook"])];s.workSigned=true;s.mfa=true;s.workToken=false;s.policyRequired=false},pass:s=>s.workToken&&s.mfa&&!workAccess(s)}];
return {fresh,act,online,connected,wifiLink,cellLink,config,failure,validIP,maskOK,compliance,workAccess,vpnError,networks,profiles,catalog,labs};
})();
if(typeof module!=="undefined")module.exports=CM;
