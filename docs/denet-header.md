# NES Widget Manager / DeNet

DeNet เป็นหมวดใน `widgets/denet/` โดยใช้ `header.js`, `content.js` และ `config.js` ร่วมกันผ่าน `config.json`.

- Header กลางยังใช้ทุกหน้าสาธารณะ
- Profile แสดง NES ID, ORCID/OIDC และ Wallet แต่ไม่อ้างสถานะล็อกอินจริง
- `<denet-home>` แสดง SellNet และ BuyNet; `<denet-service kind="sellnet">` หรือ `buynet` ใช้กับหน้าบริการ
- `widgets/manager/` เป็นหน้าแก้ไขและตัวอย่าง config; การเผยแพร่ต้องยืนยันสิทธิ์ผ่าน GitHub และ commit config.json
- ไม่เก็บ token, private key หรือข้อมูลสมาชิกใน config; ไม่เผยแพร่ระบบ Backend
- ต้องติดตั้ง Cloudflare Access ก่อนนำหน้า Manager ขึ้นโดเมนผู้ดูแลระบบ `widgets.nesblockchain.com`.
