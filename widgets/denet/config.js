(() => {
  "use strict";
  const defaults = {"profile":true,"proxy":{"visible":true,"description":"เลือก Package สำหรับแชร์ Proxy ผ่านเครือข่าย DeNet","providers":[{"id":"space","name":"Space","website":"https://spacerouter.org/"}],"packages":[{"id":"nes-denet-space","name":"nes DeNet","providerId":"space","description":"แบ่งปันทรัพยากรเครือข่ายผ่าน SpaceRouter Home Node เมื่อเชื่อม Agent ที่ได้รับอนุญาตแล้ว","promotion":"ยังไม่พบโปรโมชั่นที่ยืนยันได้ในปัจจุบัน","price":"ยังไม่กำหนดราคาแพ็กเกจ nes DeNet","terms":"SpaceRouter ระบุ Stake ขั้นต่ำ 1 SPACE สำหรับ Home Node (ไม่ใช่ค่าบริการ) และ APR 10% ต่อปีตามเงื่อนไขโครงการ Staking ขณะเปิดโครงการ ไม่รับประกันผลตอบแทน ส่วนบริการ Proxy คิดค่าบริการตามการใช้งาน ไม่มีราคาคงที่ที่ยืนยันได้จากเอกสารที่ตรวจสอบ"}]}};
  function normalize(value) {
    const v = value && typeof value === "object" ? value : {};
    const service = (key) => ({visible: typeof v[key]?.visible === "boolean" ? v[key].visible : defaults[key].visible, description: typeof v[key]?.description === "string" ? v[key].description.slice(0, 300) : defaults[key].description});
    const raw=Array.isArray(v.proxy?.providers)?v.proxy.providers:Array.isArray(v.hub?.providers)?v.hub.providers:defaults.proxy.providers;
    const providers=raw.slice(0,50).flatMap(p=>{try{if(typeof p?.id!=="string"||typeof p?.name!=="string"||!p.name.trim())return [];const u=new URL(p.website);if(u.protocol!=="https:"||u.username||u.password)return [];return [{id:p.id.slice(0,80),name:p.name.slice(0,100),website:u.href}];}catch{return [];}});
    const choices=Array.isArray(v.proxy?.packages)?v.proxy.packages:defaults.proxy.packages;
    const packages=choices.slice(0,50).flatMap(p=>{if(typeof p?.id!=="string"||!p.id.trim()||typeof p.name!=="string"||!p.name.trim()||!providers.some(x=>x.id===p.providerId))return [];return [{id:p.id.slice(0,80),name:p.name.slice(0,100),providerId:p.providerId,...Object.fromEntries(['description','promotion','price','terms'].map(k=>[k,typeof p[k]==='string'?p[k].slice(0,700):'']))}];});
    return {profile: typeof v.profile === "boolean" ? v.profile : defaults.profile,proxy:{...service("proxy"),providers,packages}};
  }
  let state=normalize(defaults);
  const get=()=>normalize(state);
  const apply=(next)=>{state=normalize(next);document.dispatchEvent(new CustomEvent("denet-config"));return get();};
  const ready = fetch(new URL("./config.json",document.currentScript.src),{cache:"no-cache"}).then(r=>{if(!r.ok)throw Error("config unavailable");return r.json();}).then(apply).catch(()=>get());
  window.NESDeNetWidgets=Object.freeze({get,preview:apply,ready});
})();