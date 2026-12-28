(() => {
  "use strict";
  if (customElements.get("denet-header")) return;
  class DeNetHeader extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return;
      const root = this.attachShadow({mode:"open"});
      root.innerHTML = `
<style>
:host{display:block;box-sizing:border-box;width:min(1120px,calc(100% - 32px));margin:8px auto 0;color-scheme:light;font:14px/1.4 system-ui,-apple-system,"Segoe UI",sans-serif;color:#171717;position:relative;z-index:20}
*{box-sizing:border-box}.bar{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:74px;padding:14px 16px;background:#fff;border:1px solid #e9e9e9;border-radius:16px;box-shadow:0 1px 4px #00000008}
a{text-decoration:none;color:inherit}.brand{display:grid;gap:0;line-height:1.1}.brand strong{font-size:24px;font-weight:650;letter-spacing:-.5px}.brand span{font-size:11px;color:#737373;letter-spacing:.02em}
details{position:relative}summary{list-style:none;display:flex;align-items:center;gap:7px;cursor:pointer;border:1px solid #e6e6e6;background:#fff;border-radius:999px;padding:9px 13px;color:#242424;white-space:nowrap;font-size:13px}summary::-webkit-details-marker{display:none}summary:hover{background:#f6f6f6}summary:focus-visible,a:focus-visible{outline:2px solid #167b77;outline-offset:3px}svg{display:block;width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}details[open] .chevron{transform:rotate(180deg)}
.panel{position:absolute;right:0;top:calc(100% + 10px);width:min(300px,calc(100vw - 66px));padding:15px;background:#fff;border:1px solid #e8e8e8;border-radius:14px;box-shadow:0 12px 40px #0002}
.panel h2{font-size:15px;line-height:1.4;margin:0 0 3px;font-weight:650}.muted{font-size:12px;color:#626262;margin:0 0 12px}.item{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:5px;padding:10px 0;border-top:1px solid #eee}.item span{font-size:12px;color:#666}.login{display:block;text-align:center;padding:10px 12px;margin-top:12px;background:#1b1b1b;color:#fff;border-radius:9px;font-weight:600}.login:hover{background:#383838}
@media(max-width:420px){:host{width:calc(100% - 20px)}.bar{padding:12px;min-height:66px}.brand strong{font-size:22px}}
</style>
<header class="bar" aria-label="DeNet">
  <a class="brand" href="/DeNet/" aria-label="DeNet หน้าหลัก"><strong>DeNet</strong><span>NESBLOCKCHAIN</span></a>
  <details>
    <summary><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="9" r="3"/><path d="M5.5 18a7 7 0 0 1 13 0"/></svg>Profile<svg class="chevron" aria-hidden="true" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg></summary>
    <section class="panel" aria-label="บัญชีสมาชิก">
      <h2>บัญชีสมาชิก</h2><p class="muted">ยังไม่มีข้อมูลสถานะบัญชีจากระบบยืนยันตัวตน</p>
      <div class="item"><strong>NES ID</strong><span>ยังไม่ตรวจสอบ</span></div>
      <div class="item"><strong>ORCID / OIDC</strong><span>ยังไม่ตรวจสอบ</span></div>
      <div class="item"><strong>Wallet</strong><span>ยังไม่เชื่อมระบบ</span></div>
      <a class="login" href="/login/">เข้าสู่ระบบ / เชื่อมบัญชี</a>
    </section>
  </details>
</header>`;
      const menu = root.querySelector("details");
      const refresh=()=>{menu.hidden=!(window.NESDeNetWidgets?.get().profile ?? true);if(menu.hidden)menu.open=false;};
      this.refreshConfig=refresh;document.addEventListener("denet-config",refresh);refresh();
      const trigger = root.querySelector("summary");
      this.closeOutside = event => { if (!event.composedPath().includes(this)) menu.open = false; };
      this.closeEscape = event => { if (event.key === "Escape" && menu.open) { menu.open = false; trigger.focus(); } };
      document.addEventListener("pointerdown", this.closeOutside);
      document.addEventListener("keydown", this.closeEscape);
    }
    disconnectedCallback() {
      document.removeEventListener("denet-config",this.refreshConfig);
      document.removeEventListener("pointerdown", this.closeOutside);
      document.removeEventListener("keydown", this.closeEscape);
    }
  }
  customElements.define("denet-header", DeNetHeader);
})();