# Header กลาง DeNet

ทุกหน้าสาธารณะบนเว็บไซต์หลักและ DeNet ใช้ Web Component เดียวกัน เพื่อเพิ่มหน้าใหม่ให้ใส่ `<script src="/widgets/denet-header.js" defer></script>` ใน `<head>` และ `<denet-header></denet-header>` หลัง `<body>` โดยไม่คัดลอก UI แยกกัน

Profile แสดง NES ID, ORCID / OIDC และ Wallet โดยไม่เก็บ token, key หรือข้อมูลสมาชิกบน static page และไม่อ้างสถานะล็อกอินจริงจนมี API ที่ตรวจสอบ session ได้

หน้า node peer ใน `blockchain/` เป็นเซิร์ฟเวอร์ทดสอบแยกต่างหาก ไม่รวมอยู่ในหน้าสาธารณะ DeNet
