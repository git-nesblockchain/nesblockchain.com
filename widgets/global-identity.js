class NesGlobalIdentity extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    const root = this.attachShadow({ mode: "open" });
    const authUrl = this.getAttribute("auth-url") || "https://auth.nesblockchain.com/";
    const items = [
      ["ISNI","ระบุบุคคลและองค์กรด้านวัฒนธรรม","https://isni.org/","อ้างอิงทะเบียนภายนอก"],
      ["VIAF","ค้นหาและเชื่อมโยงระเบียนบุคคลจากห้องสมุด","https://viaf.org/","อ้างอิงทะเบียนภายนอก"],
      ["OIDC","มาตรฐานการยืนยันตัวตนและ Login","https://openid.net/developers/how-connect-works/","เตรียมเชื่อม Identity Provider"],
      ["W3C DID","ตัวระบุตัวตนแบบกระจายศูนย์","https://www.w3.org/TR/did-core/","เตรียม DID resolver และ method"],
      ["Verifiable Credentials","หนังสือรับรองดิจิทัลที่ตรวจสอบได้","https://www.w3.org/TR/vc-data-model-2.0/","เตรียม issuer / holder / verifier"],
      ["OpenID4VC","มาตรฐานแลกเปลี่ยนข้อมูลรับรอง","https://openid.net/working-group/openid4vc/","เตรียม OpenID4VCI / OpenID4VP"]
    ];
    root.innerHTML = `
      <style>
        :host{display:block;color:#edf6ff;font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
        .panel{margin-top:16px;padding:18px;border:1px solid #29435f;border-radius:14px;background:#0a192b}
        h2{font-size:1.05rem;margin:0 0 5px}.intro{font-size:.84rem;color:#a9bdd3;margin:0 0 14px}
        .grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
        article{min-width:0;padding:12px;border:1px solid #29435f;border-radius:10px;background:#10243b}
        h3{font-size:.9rem;margin:0 0 5px}p{font-size:.78rem;line-height:1.45;color:#a9bdd3;margin:0 0 8px}
        .state{font-size:.7rem;color:#f4d99b}.state:before{content:"";display:inline-block;width:6px;height:6px;border-radius:50%;background:#d5a84c;margin:0 6px 1px 0}
        article a{font-size:.76rem;color:#8bb7ff;text-decoration:none}
        .orcid{display:flex;justify-content:center;align-items:center;padding:12px;border-radius:9px;background:#a6ce39;color:#17220a;font-weight:800;text-decoration:none;margin:0 0 14px}
        .warning{font-size:.76rem;color:#a9bdd3;line-height:1.5;margin:13px 0 0}
        @media(max-width:380px){.grid{grid-template-columns:1fr}}
      </style>
      <section class="panel" aria-label="NES Global Identity">
        <h2>NES Global Identity</h2>
        <p class="intro">เชื่อมโยงตัวระบุและข้อมูลรับรองดิจิทัลกับ NES ID</p>
        <a class="orcid" href="${authUrl}" rel="noopener">Connect with ORCID</a>
        <div class="grid">
          ${items.map(([name,desc,url,state])=>`<article><h3>${name}</h3><p>${desc}</p><span class="state">${state}</span><br><a href="${url}" target="_blank" rel="noopener noreferrer">เอกสาร / Registry ↗</a></article>`).join("")}
        </div>
        <p class="warning">สถานะนี้เป็นการเตรียมโครงสร้างและลิงก์อ้างอิง ยังไม่ใช่การเชื่อมต่อ API หรือการออก/ตรวจสอบ Credential จริง ห้ามใช้ข้อมูลจาก ISNI/VIAF เป็นหลักฐานยืนยันตัวบุคคลตามกฎหมายโดยลำพัง</p>
      </section>`;
  }
}
if (!customElements.get("nes-global-identity")) customElements.define("nes-global-identity", NesGlobalIdentity);
