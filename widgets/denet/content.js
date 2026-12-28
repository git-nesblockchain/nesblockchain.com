(()=>{"use strict";
const fallback={"profile":true,"proxy":{"visible":true,"description":"บริการเครือข่ายแบบกระจายศูนย์สำหรับสมาชิก NESBLOCKCHAIN","providers":[{"id":"space","name":"Space","website":"https://spacerouter.org/"}],"billing":{"mode":"pay-as-you-go","sampleSpacePerGB":1,"rateConfirmed":false,"alertPercent":[50,80,100],"autoTopUp":false,"currency":"USD","sampleUSDPerSpace":0.00285,"referenceTHBPerUSD":34.03,"defaultBudgetUSD":2.94}}};
const get=()=>window.NESDeNetWidgets?.get()||fallback;
class DeNetBrochures extends HTMLElement{
connectedCallback(){
if(this.shadowRoot)return;
const root=this.attachShadow({mode:"open"});
root.innerHTML=`<style>
:host{display:block;margin:32px 0;font:inherit;color:inherit}*{box-sizing:border-box}[hidden]{display:none!important}
h2{font-size:1.3rem;line-height:1.4;margin:0 0 14px;font-weight:650}
.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
article{display:flex;flex-direction:column;min-height:275px;padding:24px;border:1px solid #37516a;border-radius:16px;background:#11243c;overflow:hidden}
article.proxy{background:linear-gradient(155deg,#173d50 0%,#11243c 72%)}
article.node{background:linear-gradient(155deg,#263653 0%,#11243c 72%)}
article.price{background:linear-gradient(155deg,#193e3a 0%,#11243c 72%)}
.kicker{color:#a9e8dc;font-size:.77rem;letter-spacing:.06em;font-weight:650}
h3{font-size:clamp(1.35rem,2.5vw,1.85rem);line-height:1.22;font-weight:700;margin:14px 0 8px;color:#edf6ff}
p{color:#c2d4e5;line-height:1.65;margin:0 0 20px;font-size:.95rem}
a{color:#6be0c7;text-decoration:none;font-weight:650;font-size:.9rem;align-self:flex-start;margin-top:auto;padding:8px 0;border-bottom:1px solid #6be0c7}
a:focus-visible{outline:2px solid #edf6ff;outline-offset:4px}
.status{color:#a9bdd3;font-size:.84rem;margin:14px 0 0}
@media(max-width:790px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:540px){.grid{grid-template-columns:1fr}article{min-height:220px;padding:20px}}
</style><section id="brochures" aria-labelledby="brochures-title"><h2 id="brochures-title">บริการแนะนำ</h2><div class="grid">
<article class="proxy"><span class="kicker">SpaceRouter Proxy</span><h3>เชื่อมต่อเครือข่าย<br>แบบกระจายศูนย์</h3><p>บริการ Proxy สำหรับการเชื่อมต่อผ่านเครือข่ายของผู้ให้บริการ SpaceRouter</p><a href="https://spacerouter.org/proxy" target="_blank" rel="noopener noreferrer">ดูรายละเอียดบริการ</a></article>
<article class="node"><span class="kicker">SpaceRouter Home Node</span><h3>แบ่งปันทรัพยากร<br>เครือข่าย</h3><p>เรียนรู้การเข้าร่วมเป็นผู้ให้บริการเครือข่ายผ่าน Home Node ตามเงื่อนไขของ SpaceRouter</p><a href="https://spacerouter.org/node" target="_blank" rel="noopener noreferrer">ดูเงื่อนไขการเข้าร่วม</a></article>
<article class="price"><span class="kicker">nes DeNet · Pay as you go</span><h3>ใช้เท่าไร<br>จ่ายเท่านั้น</h3><p>แนวทางบริการของ nes DeNet จ่ายตามการใช้งานจริง ไม่มีแพ็กเกจรายเดือน โดยกำหนดวงเงินก่อนใช้งาน</p><a href="https://docs.spacecoin.org/spacerouter-proxy/service-user-guide/pay-with-space-v1.5" target="_blank" rel="noopener noreferrer">ข้อมูลการคิดค่าบริการของ Space</a></article>
</div><p class="status">nes DeNet ยังไม่เปิดให้ชำระเงินหรือเชื่อม Agent · ราคาจริงและโปรโมชั่นจะแจ้งเมื่อได้รับการยืนยัน</p></section>`;
this.refresh=()=>{root.querySelector("#brochures").hidden=!get().proxy.visible;};
document.addEventListener("denet-config",this.refresh);this.refresh();
}
disconnectedCallback(){document.removeEventListener("denet-config",this.refresh)}
}
class DeNetHome extends HTMLElement{
connectedCallback(){if(this.shadowRoot)return;const root=this.attachShadow({mode:"open"});
root.innerHTML=`<style>:host{display:block;font:inherit;color:inherit}h1{font-size:clamp(2.5rem,8vw,5rem);line-height:1.05;margin:12px 0}h2{font-size:1.6rem;margin:28px 0 10px}p{color:var(--muted,#a9bdd3);line-height:1.65}.tag{font-size:.8rem;font-weight:700;color:var(--accent,#6be0c7);letter-spacing:.1em}</style><section><span class="tag">DECENTRALIZED INTERNET NETWORK</span><h1>DeNet</h1><h2>ศูนย์บริการอินเทอร์เน็ต</h2><p id="intro"></p></section><denet-brochures></denet-brochures>`;
this.refresh=()=>{root.querySelector("#intro").textContent=get().proxy.description};document.addEventListener("denet-config",this.refresh);this.refresh();
}
disconnectedCallback(){document.removeEventListener("denet-config",this.refresh)}
}
if(!customElements.get("denet-brochures"))customElements.define("denet-brochures",DeNetBrochures);
if(!customElements.get("denet-home"))customElements.define("denet-home",DeNetHome);
})();