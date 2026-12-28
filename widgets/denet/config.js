(()=>{"use strict";
const defaults={"profile":true,"proxy":{"visible":true,"description":"ใช้บริการ Proxy ตามจริง ไม่มีแพ็กเกจรายเดือน กำหนดวงเงินสูงสุดเป็นดอลลาร์สหรัฐ (USD)","providers":[{"id":"space","name":"Space","website":"https://spacerouter.org/"}],"billing":{"mode":"pay-as-you-go","sampleSpacePerGB":1,"rateConfirmed":false,"alertPercent":[50,80,100],"autoTopUp":false,"currency":"USD","sampleUSDPerSpace":0.00285,"referenceTHBPerUSD":34.03,"defaultBudgetUSD":2.94}}};
function normalize(value){
const v=value&&typeof value==="object"?value:{},p=v.proxy||{},d=defaults.proxy;
const providers=(Array.isArray(p.providers)?p.providers:d.providers).slice(0,50).flatMap(x=>{try{if(typeof x?.id!=="string"||typeof x?.name!=="string")return [];const u=new URL(x.website);if(u.protocol!=="https:"||u.username||u.password)return [];return [{id:x.id.slice(0,80),name:x.name.slice(0,100),website:u.href}]}catch{return []}});
return {profile:typeof v.profile==="boolean"?v.profile:defaults.profile,proxy:{visible:typeof p.visible==="boolean"?p.visible:d.visible,description:typeof p.description==="string"?p.description.slice(0,300):d.description,providers,billing:{...d.billing,alertPercent:[...d.billing.alertPercent]}}};
}
let state=normalize(defaults);const get=()=>normalize(state);const apply=v=>{state=normalize(v);document.dispatchEvent(new CustomEvent("denet-config"));return get()};
const ready=fetch(new URL("./config.json",document.currentScript.src),{cache:"no-cache"}).then(r=>{if(!r.ok)throw Error("config unavailable");return r.json()}).then(apply).catch(()=>get());
window.NESDeNetWidgets=Object.freeze({get,preview:apply,ready});
})();