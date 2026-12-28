(() => {
  "use strict";
  const fallback={"profile":true,"proxy":{"visible":true,"description":"เลือก Package สำหรับแชร์ Proxy ผ่านเครือข่าย DeNet","providers":[{"id":"space","name":"Space","website":"https://spacerouter.org/"}],"packages":[{"id":"nes-denet-space","name":"nes DeNet","providerId":"space","description":"แบ่งปันทรัพยากรเครือข่ายผ่าน SpaceRouter Home Node เมื่อเชื่อม Agent ที่ได้รับอนุญาตแล้ว","promotion":"ยังไม่พบโปรโมชั่นที่ยืนยันได้ในปัจจุบัน","price":"ยังไม่กำหนดราคาแพ็กเกจ nes DeNet","terms":"SpaceRouter ระบุ Stake ขั้นต่ำ 1 SPACE สำหรับ Home Node (ไม่ใช่ค่าบริการ) และ APR 10% ต่อปีตามเงื่อนไขโครงการ Staking ขณะเปิดโครงการ ไม่รับประกันผลตอบแทน ส่วนบริการ Proxy คิดค่าบริการตามการใช้งาน ไม่มีราคาคงที่ที่ยืนยันได้จากเอกสารที่ตรวจสอบ"}]}};
  const get=()=>window.NESDeNetWidgets?.get()||fallback;
  const styles=`<style>:host{display:block;font:inherit;color:inherit}*{box-sizing:border-box}h1{font-size:clamp(2.5rem,8vw,5rem);line-height:1.05;margin:12px 0}h2{font-size:1.6rem;margin:28px 0 10px}p{color:var(--muted,#a9bdd3);line-height:1.65}.tag{font-size:.8rem;font-weight:700;color:var(--accent,#6be0c7);letter-spacing:.1em}.note,.card{background:var(--panel,#0e1d31);border:1px solid var(--line,#203854);padding:20px;border-radius:14px}.note{margin:24px 0}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr));gap:16px}.card h3{font-size:1.36rem;margin:0}.button{display:inline-block;background:var(--accent,#6be0c7);color:#062b26;padding:10px 16px;border-radius:9px;font-weight:700;text-decoration:none}a{color:var(--accent,#6be0c7)}a:focus-visible{outline:2px solid currentColor;outline-offset:4px}.hub-details{display:inline-block;margin-top:12px;font-size:.88em;text-underline-offset:3px}[hidden]{display:none!important}</style>`;
  const selectionKey="nes-denet-package";
  let selected="";
  try{selected=localStorage.getItem(selectionKey)||"";}catch{}
  const getSelected=()=>get().proxy.packages.find(provider=>provider.id===selected)||null;
  const selectPackage=id=>{
    selected=get().proxy.packages.some(provider=>provider.id===id)?id:"";
    try{if(selected)localStorage.setItem(selectionKey,selected);else localStorage.removeItem(selectionKey);}catch{}
    document.dispatchEvent(new CustomEvent("denet-package-change"));
  };
  class DeNetPackagePicker extends HTMLElement {
    connectedCallback(){
      if(this.shadowRoot)return;
      const root=this.attachShadow({mode:"open"});
      root.innerHTML=`<style>:host{display:block;margin-top:14px;color:inherit;font:inherit}label{display:block;font-weight:650;margin-bottom:7px;font-size:.9em}select{box-sizing:border-box;width:100%;padding:11px 38px 11px 12px;border:1px solid #50718c;border-radius:9px;background:#10243b;color:#edf6ff;font:inherit;cursor:pointer;color-scheme:dark}select:disabled{opacity:.6;cursor:default}select:focus-visible,a:focus-visible{outline:2px solid #6be0c7;outline-offset:3px}p{font-size:.84em;line-height:1.45;color:#a9bdd3;margin:10px 0}a{display:inline-block;color:var(--accent,#6be0c7);font-size:.88em;text-underline-offset:3px}dl{margin:14px 0 10px;padding:12px;border:1px solid #50718c;border-radius:9px}dt{font-weight:650;font-size:.9em;margin-top:10px}dt:first-child{margin-top:0}dd{margin:3px 0 0;color:var(--muted,#a9bdd3);font-size:.92em;line-height:1.55;overflow-wrap:anywhere}[hidden]{display:none!important}</style><label for="package">เลือก Package</label><select id="package"><option value="">เลือก Package</option></select><p id="state" role="status" aria-live="polite">ยังไม่ได้เลือก Package</p><div id="details" hidden><dl><dt>รายละเอียด</dt><dd id="package-description"></dd><dt>โปรโมชั่น</dt><dd id="package-promotion"></dd><dt>ราคา nes DeNet</dt><dd id="package-price"></dd><dt>เงื่อนไข Space</dt><dd id="package-terms"></dd></dl><a href="https://spacerouter.org/node" target="_blank" rel="noopener noreferrer">ข้อมูล Home Node</a> · <a href="https://spacerouter.org/proxy" target="_blank" rel="noopener noreferrer">ราคาบริการ Proxy</a></div>`;
      const select=root.querySelector("select"),state=root.querySelector("#state");
      this.refresh=()=>{
        const c=get().proxy;const current=getSelected();
        const empty=document.createElement("option");empty.value="";empty.textContent="— เลือก Package —";
        const options=c.packages.map(provider=>{const option=document.createElement("option");option.value=provider.id;option.textContent=provider.name;return option;});
        select.replaceChildren(empty,...options);
        select.disabled=!c.visible||!options.length;
        select.value=current?.id||"";
        root.querySelector('#details').hidden=!c.visible||!current;
        for(const k of ['description','promotion','price','terms'])root.querySelector('#package-'+k).textContent=current?.[k]||'ยังไม่มีข้อมูล';
        state.textContent=!c.visible?"บริการนี้ถูกปิดการแสดงชั่วคราว":!options.length?"ยังไม่มี Package":current?"เลือก "+current.name+" แล้ว · ยังไม่ได้เชื่อมต่อจริง":"ยังไม่ได้เลือก Package";
      };
      this.onSelect=()=>selectPackage(select.value);
      select.addEventListener("change",this.onSelect);
      document.addEventListener("denet-config",this.refresh);
      document.addEventListener("denet-package-change",this.refresh);
      this.refresh();
    }
    disconnectedCallback(){
      document.removeEventListener("denet-config",this.refresh);
      document.removeEventListener("denet-package-change",this.refresh);
    }
  }
  class DeNetProxyShare extends HTMLElement {
    connectedCallback(){
      if(this.shadowRoot)return;
      const root=this.attachShadow({mode:"open"});
      root.innerHTML=`<style>:host{display:block;margin:24px 0;font:14px/20px "Segoe UI",system-ui,sans-serif;color:var(--text,#edf6ff)}*{box-sizing:border-box}.panel{padding:16px;background:var(--panel,#0e1d31);border:1px solid var(--line,#203854);border-radius:14px;max-width:100%}.row{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}h2{font-family:inherit;font-size:20px;line-height:28px;font-weight:600;margin:0}p{color:var(--muted,#a9bdd3);margin:8px 0}.pill{font-size:12px;line-height:16px;padding:4px 8px;border:1px solid #64819a;border-radius:999px;color:#c9d8e6}.actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}button{font:600 14px/20px "Segoe UI",system-ui,sans-serif;border:1px solid #6be0c7;background:#6be0c7;color:#062b26;border-radius:8px;padding:8px 16px;cursor:pointer}button.secondary{background:transparent;color:#edf6ff;border-color:#50718c}button:disabled{opacity:.5;cursor:not-allowed}button:focus-visible{outline:2px solid #edf6ff;outline-offset:3px}.caption{font-size:12px;line-height:16px}[hidden]{display:none!important}</style><section aria-label="nes DeNet" class="panel"><div class="row"><h2>nes DeNet</h2><span class="pill">ยังไม่เชื่อม Agent</span></div><p class="description"></p><denet-package-picker></denet-package-picker><div class="actions"><button id="prepare" type="button">เตรียมแชร์ Proxy</button><button id="cancel" type="button" class="secondary" hidden>ยกเลิก</button></div><p class="caption" id="proxy-state" role="status" aria-live="polite"></p><p class="caption">การแชร์จริงต้องเชื่อม Agent ที่ได้รับอนุญาตก่อน ไม่มีการเปิดพอร์ตหรือส่งทราฟฟิกจากหน้านี้</p></section>`;
      const panel=root.querySelector(".panel"),prepare=root.querySelector("#prepare"),cancel=root.querySelector("#cancel"),state=root.querySelector("#proxy-state");
      let draftPackage="";
      this.refresh=()=>{const c=get(),provider=getSelected();if(!c.proxy.visible||provider?.id!==draftPackage)draftPackage="";panel.hidden=!c.proxy.visible;root.querySelector(".description").textContent=c.proxy.description;prepare.disabled=!c.proxy.visible||!provider||!!draftPackage;cancel.hidden=!draftPackage;state.textContent=draftPackage?"เตรียมแชร์ด้วย Package "+provider.name+" — บันทึกเป็นตัวอย่างในหน้านี้เท่านั้น ยังไม่ได้เปิด Proxy":provider?"Package ที่เลือก: "+provider.name+" · รอเชื่อม Agent":"เลือก Package เพื่อเตรียมการแชร์";};
      prepare.addEventListener("click",()=>{const c=get(),provider=getSelected();if(c.proxy.visible&&provider){draftPackage=provider.id;this.refresh();}});
      cancel.addEventListener("click",()=>{draftPackage="";this.refresh();});
      document.addEventListener("denet-config",this.refresh);document.addEventListener("denet-package-change",this.refresh);this.refresh();
    }
    disconnectedCallback(){document.removeEventListener("denet-config",this.refresh);document.removeEventListener("denet-package-change",this.refresh);}
  }
  class DeNetHome extends HTMLElement {
    connectedCallback(){
      if(this.shadowRoot)return;
      const root=this.attachShadow({mode:"open"});
      root.innerHTML=styles+`<section><span class="tag">DECENTRALIZED INTERNET NETWORK</span><h1>DeNet</h1><h2>ศูนย์บริการอินเทอร์เน็ต</h2><p>เครือข่ายอินเทอร์เน็ตแบบกระจายศูนย์ของ NESBLOCKCHAIN เพื่อให้สมาชิกสามารถแบ่งปันทรัพยากรเครือข่ายร่วมกัน</p></section><denet-proxy-share></denet-proxy-share>`;
    }
  }
  if(!customElements.get("denet-package-picker"))customElements.define("denet-package-picker",DeNetPackagePicker);
  if(!customElements.get("denet-proxy-share"))customElements.define("denet-proxy-share",DeNetProxyShare);
  if(!customElements.get("denet-home"))customElements.define("denet-home",DeNetHome);
})();