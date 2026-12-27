class NesOrcidConnect extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    const root = this.attachShadow({ mode: "open" });
    const authUrl = this.getAttribute("auth-url") || "https://auth.nesblockchain.com/";
    root.innerHTML = `
      <style>
        :host{display:block;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#edf6ff}
        .card{padding:22px;border:1px solid #35516d;border-radius:16px;background:linear-gradient(145deg,#10243b,#0a192b)}
        .top{display:flex;align-items:center;gap:12px;margin-bottom:12px}
        .logo{width:42px;height:42px;border-radius:50%;background:#a6ce39;display:grid;place-items:center;flex:none}
        .logo img{width:30px;height:30px}
        h2{font-size:1.05rem;margin:0}.sub{font-size:.86rem;color:#a9bdd3;margin:3px 0 0}
        a{display:flex;justify-content:center;align-items:center;gap:10px;width:100%;box-sizing:border-box;margin-top:18px;padding:14px 16px;border-radius:10px;background:#a6ce39;color:#17220a;text-decoration:none;font-weight:800}
        a:hover{filter:brightness(1.06)}a:focus-visible{outline:3px solid #8bb7ff;outline-offset:3px}
        .help{font-size:.8rem;color:#a9bdd3;line-height:1.5;margin:13px 0 0}
      </style>
      <section class="card" aria-label="ORCID Connect">
        <div class="top">
          <span class="logo"><img src="https://orcid.org/assets/vectors/orcid.logo.icon.svg" alt=""></span>
          <div><h2>ORCID Connect</h2><p class="sub">ยืนยันตัวตนด้วย ORCID iD</p></div>
        </div>
        <p class="sub">เชื่อมบัญชี ORCID ของคุณกับ NES Blockchain ผ่านระบบ OAuth อย่างปลอดภัย</p>
        <a href="${authUrl}" rel="noopener"><span>Connect with ORCID</span><span aria-hidden="true">↗</span></a>
        <p class="help">คุณจะถูกนำไปยัง ORCID เพื่อเข้าสู่ระบบและอนุญาตการเชื่อมต่อ จากนั้นระบบจะกลับมายัง NES Authentication</p>
      </section>`;
  }
}
if (!customElements.get("nes-orcid-connect")) customElements.define("nes-orcid-connect", NesOrcidConnect);
