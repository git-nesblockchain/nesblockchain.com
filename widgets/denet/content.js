(() => {
  "use strict";
  const names={buynet:"BuyNet",hub:"DeNet Hub"};
  const fallback={"profile":true,"proxy":{"visible":true,"description":"แบ่งปัน Proxy ผ่านผู้ให้บริการเครือข่ายที่เลือก"},"buynet":{"visible":true,"description":"ผู้ใช้ค้นหาและซื้อบริการเครือข่ายจากสมาชิก"},"hub":{"visible":true,"description":"ศูนย์กลางเลือกผู้ให้บริการเครือข่ายสำหรับการแชร์ Proxy และ BuyNet","providers":[{"id":"space","name":"Space","website":"https://spacerouter.org/"}]}};
  const get=()=>window.NESDeNetWidgets?.get()||fallback;
  const styles=`<style>:host{display:block;font:inherit;color:inherit}*{box-sizing:border-box}h1{font-size:clamp(2.5rem,8vw,5rem);line-height:1.05;margin:12px 0}h2{font-size:1.6rem;margin:28px 0 10px}p{color:var(--muted,#a9bdd3);line-height:1.65}.tag{font-size:.8rem;font-weight:700;color:var(--accent,#6be0c7);letter-spacing:.1em}.note,.card{background:var(--panel,#0e1d31);border:1px solid var(--line,#203854);padding:20px;border-radius:14px}.note{margin:24px 0}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr));gap:16px}.card h3{font-size:1.36rem;margin:0}.button{display:inline-block;background:var(--accent,#6be0c7);color:#062b26;padding:10px 16px;border-radius:9px;font-weight:700;text-decoration:none}a{color:var(--accent,#6be0c7)}a:focus-visible{outline:2px solid currentColor;outline-offset:4px}.hub-details{display:inline-block;margin-top:12px;font-size:.88em;text-underline-offset:3px}[hidden]{display:none!important}</style>`;
  const selectionKey="nes-denet-provider";
  let selected="";
  try{selected=localStorage.getItem(selectionKey)||"";}catch{}
  const getSelected=()=>get().hub.providers.find(provider=>provider.id===selected)||null;
  const selectProvider=id=>{
    selected=get().hub.providers.some(provider=>provider.id===id)?id:"";
    try{if(selected)localStorage.setItem(selectionKey,selected);else localStorage.removeItem(selectionKey);}catch{}
    document.dispatchEvent(new CustomEvent("denet-provider-change"));
  };
  class DeNetProviderPicker extends HTMLElement {
    connectedCallback(){
      if(this.shadowRoot)return;
      const root=this.attachShadow({mode:"open"});
      root.innerHTML=`<style>:host{display:block;margin-top:14px;color:inherit;font:inherit}label{display:block;font-weight:650;margin-bottom:7px;font-size:.9em}select{box-sizing:border-box;width:100%;padding:11px 38px 11px 12px;border:1px solid #50718c;border-radius:9px;background:#10243b;color:#edf6ff;font:inherit;cursor:pointer;color-scheme:dark}select:disabled{opacity:.6;cursor:default}select:focus-visible,a:focus-visible{outline:2px solid #6be0c7;outline-offset:3px}p{font-size:.84em;line-height:1.45;color:#a9bdd3;margin:10px 0}a{display:inline-block;color:var(--accent,#6be0c7);font-size:.88em;text-underline-offset:3px}[hidden]{display:none!important}</style><label for="provider">เลือกผู้ให้บริการ</label><select id="provider"><option value="">เลือกผู้ให้บริการ</option></select><p id="state" role="status" aria-live="polite">ยังไม่ได้เลือกผู้ให้บริการ</p><a id="provider-link" target="_blank" rel="noopener noreferrer" hidden>เว็บไซต์ผู้ให้บริการ</a>`;
      const select=root.querySelector("select"),state=root.querySelector("#state"),link=root.querySelector("#provider-link");
      this.refresh=()=>{
        const c=get().hub;const current=getSelected();
        const empty=document.createElement("option");empty.value="";empty.textContent="— เลือกผู้ให้บริการ —";
        const options=c.providers.map(provider=>{const option=document.createElement("option");option.value=provider.id;option.textContent=provider.name;return option;});
        select.replaceChildren(empty,...options);
        select.disabled=!c.visible||!options.length;
        select.value=current?.id||"";
        state.textContent=!c.visible?"บริการนี้ถูกปิดการแสดงชั่วคราว":!options.length?"ยังไม่มีผู้ให้บริการ":current?"เลือก "+current.name+" แล้ว · ยังไม่ได้เชื่อมต่อจริง":"ยังไม่ได้เลือกผู้ให้บริการ";
        if(current&&c.visible){link.href=current.website;link.hidden=false;}else{link.removeAttribute("href");link.hidden=true;}
      };
      this.onSelect=()=>selectProvider(select.value);
      select.addEventListener("change",this.onSelect);
      document.addEventListener("denet-config",this.refresh);
      document.addEventListener("denet-provider-change",this.refresh);
      this.refresh();
    }
    disconnectedCallback(){
      document.removeEventListener("denet-config",this.refresh);
      document.removeEventListener("denet-provider-change",this.refresh);
    }
  }
  class DeNetProxyShare extends HTMLElement {
    connectedCallback(){
      if(this.shadowRoot)return;
      const root=this.attachShadow({mode:"open"});
      root.innerHTML=`<style>:host{display:block;margin:24px 0;font:14px/20px "Segoe UI",system-ui,sans-serif;color:var(--text,#edf6ff)}*{box-sizing:border-box}.panel{padding:16px;background:var(--panel,#0e1d31);border:1px solid var(--line,#203854);border-radius:14px;max-width:100%}.row{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}h2{font-family:inherit;font-size:20px;line-height:28px;font-weight:600;margin:0}p{color:var(--muted,#a9bdd3);margin:8px 0}.pill{font-size:12px;line-height:16px;padding:4px 8px;border:1px solid #64819a;border-radius:999px;color:#c9d8e6}.actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}button{font:600 14px/20px "Segoe UI",system-ui,sans-serif;border:1px solid #6be0c7;background:#6be0c7;color:#062b26;border-radius:8px;padding:8px 16px;cursor:pointer}button.secondary{background:transparent;color:#edf6ff;border-color:#50718c}button:disabled{opacity:.5;cursor:not-allowed}button:focus-visible{outline:2px solid #edf6ff;outline-offset:3px}.caption{font-size:12px;line-height:16px}[hidden]{display:none!important}</style><section aria-label="Proxy Sharing Widget" class="panel"><div class="row"><h2>แชร์ Proxy</h2><span class="pill">ยังไม่เชื่อม Agent</span></div><p class="description"></p><denet-provider-picker></denet-provider-picker><div class="actions"><button id="prepare" type="button">เตรียมแชร์ Proxy</button><button id="cancel" type="button" class="secondary" hidden>ยกเลิก</button></div><p class="caption" id="proxy-state" role="status" aria-live="polite"></p><p class="caption">การแชร์จริงต้องเชื่อม Agent ที่ได้รับอนุญาตก่อน ไม่มีการเปิดพอร์ตหรือส่งทราฟฟิกจากหน้านี้</p></section>`;
      const panel=root.querySelector(".panel"),prepare=root.querySelector("#prepare"),cancel=root.querySelector("#cancel"),state=root.querySelector("#proxy-state");
      let draftProvider="";
      this.refresh=()=>{const c=get(),provider=getSelected();if(!c.proxy.visible||!c.hub.visible||provider?.id!==draftProvider)draftProvider="";panel.hidden=!c.proxy.visible;root.querySelector(".description").textContent=c.proxy.description;prepare.disabled=!c.proxy.visible||!c.hub.visible||!provider||!!draftProvider;cancel.hidden=!draftProvider;state.textContent=draftProvider?"เตรียมแชร์ผ่าน "+provider.name+" — บันทึกเป็นตัวอย่างในหน้านี้เท่านั้น ยังไม่ได้เปิด Proxy":provider&&c.hub.visible?"ผู้ให้บริการที่เลือก: "+provider.name+" · รอเชื่อม Agent":"เลือกผู้ให้บริการเพื่อเตรียมการแชร์";};
      prepare.addEventListener("click",()=>{const c=get(),provider=getSelected();if(c.proxy.visible&&c.hub.visible&&provider){draftProvider=provider.id;this.refresh();}});
      cancel.addEventListener("click",()=>{draftProvider="";this.refresh();});
      document.addEventListener("denet-config",this.refresh);document.addEventListener("denet-provider-change",this.refresh);this.refresh();
    }
    disconnectedCallback(){document.removeEventListener("denet-config",this.refresh);document.removeEventListener("denet-provider-change",this.refresh);}
  }
  class DeNetHome extends HTMLElement {
    connectedCallback(){
      if(this.shadowRoot)return;
      const root=this.attachShadow({mode:"open"});
      root.innerHTML=styles+`<section><span class="tag">DECENTRALIZED INTERNET NETWORK</span><h1>DeNet</h1><h2>ศูนย์บริการอินเทอร์เน็ต</h2><p>เครือข่ายอินเทอร์เน็ตแบบกระจายศูนย์ของ NESBLOCKCHAIN เพื่อให้สมาชิกสามารถแบ่งปันและเข้าถึงทรัพยากรเครือข่ายร่วมกัน</p></section><div class="note" role="status">อยู่ระหว่างพัฒนา — ยังไม่เปิดซื้อขายหรือให้บริการจริง</div><denet-proxy-share></denet-proxy-share><section aria-label="บริการหลัก"><h2>บริการหลัก</h2><div class="grid"><article class="card" data-service="buynet"><h3>BuyNet</h3><p></p><a class="button" href="/DeNet/buynet/">เข้าสู่ BuyNet</a></article><article class="card" data-service="hub"><h3>DeNet Hub</h3><p></p><denet-provider-picker></denet-provider-picker><a class="hub-details" href="/DeNet/hub/">รายละเอียดผู้ให้บริการ</a></article></div><p class="none" hidden>ยังไม่มีบริการเปิดแสดง</p></section>`;
      this.refresh=()=>{const c=get();for(const key of Object.keys(names)){const card=root.querySelector('[data-service="'+key+'"]');card.hidden=!c[key].visible;card.querySelector("p").textContent=c[key].description;}root.querySelector(".none").hidden=c.buynet.visible||c.hub.visible;};
      document.addEventListener("denet-config",this.refresh);this.refresh();
    }
    disconnectedCallback(){document.removeEventListener("denet-config",this.refresh);}
  }
  class DeNetService extends HTMLElement {
    connectedCallback(){
      if(this.shadowRoot)return;
      const key=this.getAttribute("kind");if(!Object.hasOwn(names,key))return;
      const root=this.attachShadow({mode:"open"});
      root.innerHTML=styles+`<a href="/DeNet/">← กลับ DeNet</a><h1></h1><p></p><div class="note" role="status"></div><a class="button" href="/login/">เชื่อมบัญชีสมาชิก</a>`;
      root.querySelector("h1").textContent=names[key];
      if(key==="hub"){
        root.querySelector(".button").remove();
        const section=document.createElement("section");section.innerHTML='<h2>ผู้ให้บริการ</h2><denet-provider-picker></denet-provider-picker><div class="grid" id="providers"></div><p>ใช้ Widget แชร์ Proxy บนหน้าหลัก หรือเลือก BuyNet เพื่อค้นหาบริการเมื่อระบบพร้อมใช้งาน</p><p><a href="/DeNet/">แชร์ Proxy</a> · <a href="/DeNet/buynet/">BuyNet</a></p>';
        root.append(section);
        this.refresh=()=>{const c=get().hub;root.querySelector("p").textContent=c.description;root.querySelector(".note").textContent=c.visible?"อยู่ระหว่างเตรียมเชื่อมต่อ — ยังไม่ได้ตรวจสอบสถานะหรือเปิดธุรกรรมจริง":"บริการนี้ถูกปิดการแสดงชั่วคราว";section.hidden=!c.visible;const list=root.querySelector("#providers");list.replaceChildren();for(const provider of c.providers){const card=document.createElement("article");card.className="card";const title=document.createElement("h3");title.textContent=provider.name;const state=document.createElement("p");state.textContent="ยังไม่ยืนยันการเชื่อมต่อ";const link=document.createElement("a");link.className="button";link.href=provider.website;link.target="_blank";link.rel="noopener noreferrer";link.textContent="เว็บไซต์ผู้ให้บริการ";card.append(title,state,link);list.append(card);}if(!c.providers.length){const empty=document.createElement("p");empty.textContent="ยังไม่มีผู้ให้บริการในรายการ";list.append(empty);}};
      }else{
        this.refresh=()=>{const c=get()[key];root.querySelector("p").textContent=c.description;root.querySelector(".note").textContent=c.visible?"อยู่ระหว่างพัฒนา — ยังไม่เปิดบริการซื้อขายจริง":"บริการนี้ถูกปิดการแสดงชั่วคราว";root.querySelector(".button").hidden=!c.visible;};
      }
      document.addEventListener("denet-config",this.refresh);this.refresh();
    }
    disconnectedCallback(){document.removeEventListener("denet-config",this.refresh);}
  }
  if(!customElements.get("denet-provider-picker"))customElements.define("denet-provider-picker",DeNetProviderPicker);
  if(!customElements.get("denet-proxy-share"))customElements.define("denet-proxy-share",DeNetProxyShare);
  if(!customElements.get("denet-home"))customElements.define("denet-home",DeNetHome);
  if(!customElements.get("denet-service"))customElements.define("denet-service",DeNetService);
})();