(async()=>{
"use strict";
const api=window.NESDeNetWidgets;
if(!api)return;
const baseline=await api.ready;
const $=id=>document.getElementById(id);
const fields=["profile","proxy","proxy-description"];
const status=t=>$("status").textContent=t;
function load(c){$("profile").checked=c.profile;for(const k of ["proxy"]){$(k).checked=c[k].visible;$(k+"-description").value=c[k].description;}$("proxy-billing").textContent="จ่ายตามจริง · สมาชิกกำหนดวงเงิน USD · ไม่เติมเงินอัตโนมัติ (ตัวอย่าง)";api.preview(c);}
function draft(){return {profile:$("profile").checked,proxy:{visible:$("proxy").checked,description:$("proxy-description").value,providers:baseline.proxy.providers,billing:baseline.proxy.billing}};}
function json(){return JSON.stringify(draft(),null,2)+"\n";}
load(baseline);
for(const id of fields)$(id).addEventListener("input",()=>{api.preview(draft());status("ปรับตัวอย่างแล้ว — ยังไม่ได้เผยแพร่");});
$("reset").addEventListener("click",()=>{load(baseline);status("คืนค่าตาม config ที่เปิดเมื่อเริ่มต้นแล้ว");});
$("download").addEventListener("click",()=>{const url=URL.createObjectURL(new Blob([json()],{type:"application/json"}));const a=document.createElement("a");a.href=url;a.download="config.json";a.click();URL.revokeObjectURL(url);status("สร้างไฟล์แล้ว — ให้นำไปบันทึกบน GitHub");});
$("copy").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(json());status("คัดลอกแล้ว — นำไปวางในไฟล์ config บน GitHub");}catch{status("คัดลอกไม่สำเร็จ กรุณาดาวน์โหลด config แทน");}});
})();