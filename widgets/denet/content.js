(() => {
  "use strict";
  const names={sellnet:"SellNet",buynet:"BuyNet",hub:"DeNet Hub"};
  const fallback={"profile":true,"sellnet":{"visible":true,"description":"ผู้ให้บริการแบ่งปันแบนด์วิดท์และทรัพยากรเครือข่ายเพื่อสร้างรายได้"},"buynet":{"visible":true,"description":"ผู้ใช้ค้นหาและซื้อบริการเครือข่ายจากสมาชิก"},"hub":{"visible":true,"description":"ศูนย์กลางเชื่อมโยงผู้ให้บริการเครือข่ายกับสมาชิก SellNet และ BuyNet","providers":[{"id":"space","name":"Space","website":"https://spacerouter.org/"}]}};
  const get=()=>window.NESDeNetWidgets?.get()||fallback;
  const styles=`<style>:host{display:block;font:inherit;color:inherit}*{box-sizing:border-box}h1{font-size:clamp(2.5rem,8vw,5rem);line-height:1.05;margin:12px 0}h2{font-size:1.6rem;margin:28px 0 10px}p{color:var(--muted,#a9bdd3);line-height:1.65}.tag{font-size:.8rem;font-weight:700;color:var(--accent,#6be0c7);letter-spacing:.1em}.note,.card{background:var(--panel,#0e1d31);border:1px solid var(--line,#203854);padding:20px;border-radius:14px}.note{margin:24px 0}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr));gap:16px}.card h3{font-size:1.36rem;margin:0}.button{display:inline-block;background:var(--accent,#6be0c7);color:#062b26;padding:10px 16px;border-radius:9px;font-weight:700;text-decoration:none}a{color:var(--accent,#6be0c7)}a:focus-visible{outline:2px solid currentColor;outline-offset:4px}[hidden]{display:none!important}</style>`;
  class DeNetHome extends HTMLElement {
    connectedCallback(){
      if(this.shadowRoot)return;
      const root=this.attachShadow({mode:"open"});
      root.innerHTML=styles+`<section><span class="tag">DECENTRALIZED INTERNET NETWORK</span><h1>DeNet</h1><h2>ศูนย์บริการอินเทอร์เน็ต</h2><p>เครือข่ายอินเทอร์เน็ตแบบกระจายศูนย์ของ NESBLOCKCHAIN เพื่อให้สมาชิกสามารถแบ่งปันและเข้าถึงทรัพยากรเครือข่ายร่วมกัน</p></section><div class="note" role="status">อยู่ระหว่างพัฒนา — ยังไม่เปิดซื้อขายหรือให้บริการจริง</div><section aria-label="บริการหลัก"><h2>บริการหลัก</h2><div class="grid"><article class="card" data-service="sellnet"><h3>SellNet</h3><p></p><a class="button" href="/DeNet/sellnet">เข้าสู่ SellNet</a></article><article class="card" data-service="buynet"><h3>BuyNet</h3><p></p><a class="button" href="/DeNet/buynet/">เข้าสู่ BuyNet</a></article><article class="card" data-service="hub"><h3>DeNet Hub</h3><p></p><a class="button" href="/DeNet/hub/">เข้าสู่ DeNet Hub</a></article></div><p class="none" hidden>ยังไม่มีบริการเปิดแสดง</p></section>`;
      this.refresh=()=>{const c=get();for(const key of Object.keys(names)){const card=root.querySelector('[data-service="'+key+'"]');card.hidden=!c[key].visible;card.querySelector("p").textContent=c[key].description;}root.querySelector(".none").hidden=c.sellnet.visible||c.buynet.visible||c.hub.visible;};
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
        const section=document.createElement("section");section.innerHTML='<h2>ผู้ให้บริการ</h2><div class="grid" id="providers"></div><p>เลือก SellNet เพื่อเสนอขาย หรือ BuyNet เพื่อค้นหาบริการเมื่อระบบพร้อมใช้งาน</p><p><a href="/DeNet/sellnet">SellNet</a> · <a href="/DeNet/buynet/">BuyNet</a></p>';
        root.append(section);
        this.refresh=()=>{const c=get().hub;root.querySelector("p").textContent=c.description;root.querySelector(".note").textContent=c.visible?"อยู่ระหว่างเตรียมเชื่อมต่อ — ยังไม่ได้ตรวจสอบสถานะหรือเปิดธุรกรรมจริง":"บริการนี้ถูกปิดการแสดงชั่วคราว";section.hidden=!c.visible;const list=root.querySelector("#providers");list.replaceChildren();for(const provider of c.providers){const card=document.createElement("article");card.className="card";const title=document.createElement("h3");title.textContent=provider.name;const state=document.createElement("p");state.textContent="ยังไม่ยืนยันการเชื่อมต่อ";const link=document.createElement("a");link.className="button";link.href=provider.website;link.target="_blank";link.rel="noopener noreferrer";link.textContent="เว็บไซต์ผู้ให้บริการ";card.append(title,state,link);list.append(card);}if(!c.providers.length){const empty=document.createElement("p");empty.textContent="ยังไม่มีผู้ให้บริการในรายการ";list.append(empty);}};
      }else{
        this.refresh=()=>{const c=get()[key];root.querySelector("p").textContent=c.description;root.querySelector(".note").textContent=c.visible?"อยู่ระหว่างพัฒนา — ยังไม่เปิดบริการซื้อขายจริง":"บริการนี้ถูกปิดการแสดงชั่วคราว";root.querySelector(".button").hidden=!c.visible;};
      }
      document.addEventListener("denet-config",this.refresh);this.refresh();
    }
    disconnectedCallback(){document.removeEventListener("denet-config",this.refresh);}
  }
  if(!customElements.get("denet-home"))customElements.define("denet-home",DeNetHome);
  if(!customElements.get("denet-service"))customElements.define("denet-service",DeNetService);
})();