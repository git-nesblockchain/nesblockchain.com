# NES Widgets / DeNet

หน้า DeNet แสดง Header, Profile Widget และ Widget nes DeNet สำหรับแชร์ Proxy โดยใช้ `widgets/denet/` เป็นโมดูลกลาง

- `config.json`: มี `profile` และ `proxy` เท่านั้น รายชื่อผู้ให้บริการอยู่ที่ `proxy.providers` เริ่มต้นด้วย Space
- ตัวเลือกผู้ให้บริการใน Proxy Sharing Widget จดจำเพียง ID ใน localStorage; ไม่มีการส่งข้อมูลไปยังผู้ให้บริการ
- ปุ่มเตรียมแชร์เป็นตัวอย่างในหน้าเว็บ ยังไม่สั่ง Agent, เปิดพอร์ต, ลงทะเบียน Node หรือส่งทราฟฟิกจริง
- Widget Manager แสดงและจัดการ Profile กับ Proxy Sharing เท่านั้น การเผยแพร่ config ต้องผ่าน GitHub
- เส้นทางเดิม SellNet, BuyNet และ DeNet Hub พากลับหน้า DeNet โดยไม่ลบ Worker เก่าหรือข้อมูลภายใน
- ไม่แสดง API, token, private key, ข้อมูลสมาชิก หรือรายละเอียด Backend บนหน้าเว็บสาธารณะ

การแชร์ Proxy จริงต้องพัฒนา API ตรวจสอบสิทธิ์และสถานะ Agent ก่อนเปิดใช้งาน.
