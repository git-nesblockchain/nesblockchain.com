(() => {
  "use strict";
  const defaults = {"profile":true,"sellnet":{"visible":true,"description":"ผู้ให้บริการแบ่งปันแบนด์วิดท์และทรัพยากรเครือข่ายเพื่อสร้างรายได้"},"buynet":{"visible":true,"description":"ผู้ใช้ค้นหาและซื้อบริการเครือข่ายจากสมาชิก"},"hub":{"visible":true,"description":"ศูนย์กลางเชื่อมโยงผู้ให้บริการเครือข่ายกับสมาชิก SellNet และ BuyNet","providers":[{"id":"space","name":"Space","website":"https://spacerouter.org/"}]}};
  function normalize(value) {
    const v = value && typeof value === "object" ? value : {};
    const service = (key) => ({visible: typeof v[key]?.visible === "boolean" ? v[key].visible : defaults[key].visible, description: typeof v[key]?.description === "string" ? v[key].description.slice(0, 300) : defaults[key].description});
    const raw=Array.isArray(v.hub?.providers)?v.hub.providers:defaults.hub.providers;
    const providers=raw.slice(0,50).flatMap(p=>{try{if(typeof p?.id!=="string"||typeof p?.name!=="string"||!p.name.trim())return [];const u=new URL(p.website);if(u.protocol!=="https:"||u.username||u.password)return [];return [{id:p.id.slice(0,80),name:p.name.slice(0,100),website:u.href}];}catch{return [];}});
    return {profile: typeof v.profile === "boolean" ? v.profile : defaults.profile,sellnet:service("sellnet"),buynet:service("buynet"),hub:{...service("hub"),providers}};
  }
  let state=normalize(defaults);
  const get=()=>normalize(state);
  const apply=(next)=>{state=normalize(next);document.dispatchEvent(new CustomEvent("denet-config"));return get();};
  const ready = fetch(new URL("./config.json",document.currentScript.src),{cache:"no-cache"}).then(r=>{if(!r.ok)throw Error("config unavailable");return r.json();}).then(apply).catch(()=>get());
  window.NESDeNetWidgets=Object.freeze({get,preview:apply,ready});
})();