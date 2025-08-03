# 🧠 Final Exam Project: ระบบตรวจจับและจำแนกโรคใบข้าวโพดด้วย Deep Learning

โปรเจกต์นี้พัฒนา Web Application สำหรับแสดงหัวข้องานวิจัย พร้อมระบบจัดการรายการอ้างอิง โดยใช้เทคโนโลยี:

- ✅ Backend: **FastAPI** (Python)
- ✅ Frontend: **React**
- ✅ Database: **PostgreSQL**
- ✅ Deployment: **Docker + Docker Compose**
- ✅ Hosting: **AWS EC2 (Ubuntu)**

---

## 📁 โครงสร้างโปรเจกต์

```
finalexam/
├── backend/
│   ├── main.py               # FastAPI API logic
│   └── Dockerfile
│
├── frontend/
│   ├── src/
│   │   ├── App.js
│   │   ├── ReferencePage.js
│   │   └── MyResearchPage.js
│   └── Dockerfile
│
├── db/
│   └── init.sql              # SQL สำหรับสร้างตาราง reference
│
├── .env                      # Environment Variables
├── docker-compose.yml       # Docker Compose config
└── README.md                 # เอกสารสรุป
```

---

## 🚀 วิธีใช้งานบนเครื่อง Local

### 1. Clone โปรเจกต์
```bash
git clone https://github.com/your-username/finalexam.git
cd finalexam
```

### 2. สร้างไฟล์ `.env`
```env
POSTGRES_HOST=db
POSTGRES_DB=finalexam_db
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
```

### 3. รันด้วย Docker Compose
```bash
docker compose up --build
```

### 4. เปิดใช้งาน
- Frontend: http://localhost
- Backend API: http://localhost:8000/api/reference

---

## ☁️ วิธี Deploy บน AWS EC2

### 1. สร้าง EC2 Instance
- OS: Ubuntu 20.04/22.04
- เปิดพอร์ต: 22, 80, 443, 3000, 8000

### 2. ติดตั้ง Docker และ Docker Compose
```bash
sudo apt update
sudo apt install docker.io docker-compose -y
```

### 3. อัปโหลดไฟล์ขึ้นเซิร์ฟเวอร์
```bash
scp -r finalexam.zip ubuntu@<EC2_PUBLIC_IP>:/home/ubuntu/
```

### 4. รันโปรเจกต์
```bash
unzip finalexam.zip
cd finalexam
docker compose up --build -d
```

### 5. เข้าชมระบบ
- React Web: http://<EC2_PUBLIC_IP>
- API: http://<EC2_PUBLIC_IP>:8000/api/reference

---

## 🧪 ฟีเจอร์

| ฟีเจอร์                   | รายละเอียด |
|---------------------------|------------|
| 🧠 หัวข้องานวิจัย          | แสดงเนื้อหาและผลการพัฒนา |
| 📚 ระบบอ้างอิง              | เพิ่ม/ลบ/แก้ไข/แสดงรายการอ้างอิง |
| 🔗 เชื่อมต่อ PostgreSQL    | ใช้งานร่วมกับ init.sql |
| 🐳 Docker รองรับครบวงจร    | ใช้งานง่ายในทุกเครื่อง |
| ☁️ รองรับ Deploy ขึ้น Cloud | พร้อมใช้งานบน AWS EC2 |

---

## 👨‍🎓 ผู้จัดทำ

- นาย [อารักษ์ ลิบน้อย] รหัสนักศึกษา [66130503]
- วันที่จัดทำ: 03/08/2025

