# HOMEMA Frontend

หน้าเว็บของ HOMEMA เป็น React (Create React App) แยกจาก API แล้ว

API อยู่ที่ [HOMEMA-backend](https://github.com/ZXINNATTAPAT/HOMEMA-backend)

## รันบนเครื่อง

ต้องมี Node.js 20

```bash
cp .env.example .env.local
npm install
npm start
```

หน้าเว็บจะรันที่ [http://localhost:3000](http://localhost:3000)

## ตัวแปรแวดล้อม

- `REACT_APP_API_URL` — URL ของ API เช่น `http://localhost:5000` หรือ `https://homema-api.onrender.com`

หน้าเว็บไม่เก็บ JWT ใน `localStorage` แล้ว ให้เรียก API ด้วย `credentials: "include"` และส่ง `X-CSRF-Token` จากค่าที่ `/login` หรือ `/protected` คืนมา

## Deploy บน Render

ใช้ Static Site จาก repo นี้:

- Root Directory = `/` (รากของ repo)
- Build Command = `npm run build`
- Publish Directory = `build`

ตั้ง `REACT_APP_API_URL` ให้ชี้ไป URL ของ backend
