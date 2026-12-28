# NES Widget Manager / DeNet

DeNet เป็นหมวดใน `widgets/denet/` โดยใช้ `header.js`, `content.js` และ `config.js` ร่วมกันผ่าน `config.json`.

- Header กลางยังใช้ทุกหน้าสาธารณะ
- Profile แสดง NES ID, ORCID/OIDC และ Wallet แต่ไม่อ้างสถานะล็อกอินจริง
- `<denet-home>` แสดง Proxy Sharing Widget แยกจากรายการบริการ BuyNet และ DeNet Hub; หน้าเดิม `/DeNet/sellnet` เปลี่ยนไปยัง DeNet เพื่อคงลิงก์เดิม
- `widgets/manager/` เป็นหน้าแก้ไขและตัวอย่าง config; การเผยแพร่ต้องยืนยันสิทธิ์ผ่าน GitHub และ commit config.json
- ไม่เก็บ token, private key หรือข้อมูลสมาชิกใน config; ไม่เผยแพร่ระบบ Backend
- ต้องติดตั้ง Cloudflare Access ก่อนนำหน้า Manager ขึ้นโดเมนผู้ดูแลระบบ `widgets.nesblockchain.com`.

## DeNet Hub

`/DeNet/hub/` เป็นทะเบียนผู้ให้บริการ โดยเริ่มจาก Space (SpaceRouter) เพียงรายเดียว ข้อมูลสาธารณะมีชื่อและเว็บไซต์เท่านั้น ไม่แสดงโหนดภายใน, API, คีย์ หรือข้อมูลบัญชี และไม่อ้างการเชื่อมต่อจนกว่าจะมีการทดสอบจริง จัดการการแสดงผลและคำอธิบายจาก Widget Manager; รายชื่อผู้ให้บริการเก็บใน `hub.providers` ของ config.json.

ผู้ใช้งานเลือกผู้ให้บริการได้จาก DeNet Hub บนหน้าหลักและหน้ารายละเอียด; บันทึกเฉพาะ ID ผู้ให้บริการใน localStorage ของเบราว์เซอร์ ไม่มีการเรียก API หรือลงทะเบียนกับผู้ให้บริการจนกว่าจะพัฒนาระบบเชื่อมต่อจริง การเลือกใน Widget Manager เป็นเพียงตัวอย่างในโดเมนผู้ดูแลและไม่กระทบผู้ใช้จริง.

## Proxy Sharing Widget

ใช้ `<denet-proxy-share>` และ `proxy` ใน config.json เพื่อแสดงส่วนแชร์ Proxy โดยเลือกผู้ให้บริการร่วมกับ DeNet Hub. ปุ่มเตรียมแชร์ทำงานเฉพาะในหน้าเว็บ ยังไม่สั่ง Agent, เปิดพอร์ต, ลงทะเบียน Node หรือส่งทราฟฟิกจริง ต้องพัฒนา API ตรวจสอบสิทธิ์และสถานะ Agent ก่อนเปิดการใช้งานจริง.
