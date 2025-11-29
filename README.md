# Go-Eat 🍽️

แอปพลิเคชันค้นหาและแนะนำร้านอาหาร พร้อมแสดงแผนที่ตำแหน่งที่ตั้งร้าน

## เทคโนโลยีที่ใช้

### Backend
- Go 1.21+
- Gin Web Framework
- Google Maps API

### Frontend
- React 19
- TypeScript
- Material-UI (MUI)
- Vite
- Google Maps JavaScript API

## ขั้นตอนการติดตั้งและใช้งาน

### 1. Clone โปรเจค

```bash
git clone <repository-url>
cd go-eat
```

### 2. ตั้งค่า Backend

#### 2.1 ติดตั้ง Dependencies

```bash
cd backend
go mod download
```

#### 2.2 สร้างไฟล์ .env

สร้างไฟล์ `.env` ในโฟลเดอร์ `backend/` และใส่ค่าดังนี้:

```env
PORT=3000
GOOGLE_API_KEY=your_google_api_key_here
```

**วิธีขอ Google API Key:**
1. เข้าไปที่ [Google Cloud Console](https://console.cloud.google.com/)
2. สร้าง Project ใหม่หรือเลือก Project ที่มีอยู่
3. เปิดใช้งาน APIs:
   - Google Maps JavaScript API
   - Places API
   - Geocoding API
4. ไปที่ "Credentials" และสร้าง API Key
5. คัดลอก API Key มาใส่ในไฟล์ `.env`

#### 2.3 รัน Backend Server

```bash
go run main.go
```

Backend จะรันที่ `http://localhost:3000`

### 3. ตั้งค่า Frontend

#### 3.1 ติดตั้ง Dependencies

```bash
cd frontent/go-eat
npm install
```

#### 3.2 สร้างไฟล์ .env (ถ้าต้องการ)

หากต้องการกำหนดค่า environment variables สำหรับ frontend สร้างไฟล์ `.env` ในโฟลเดอร์ `frontent/go-eat/`:

```env
VITE_API_URL=http://localhost:3000
VITE_GOOGLE_MAPS_API_KEY=your_google_api_key_here
```

#### 3.3 รัน Frontend Development Server

```bash
npm run dev
```

Frontend จะรันที่ `http://localhost:5173` (หรือพอร์ตที่ Vite กำหนดให้)

### 4. Build สำหรับ Production

#### Backend

```bash
cd backend
go build -o go-eat-server main.go
./go-eat-server
```

#### Frontend

```bash
cd frontent/go-eat
npm run build
```

ไฟล์ที่ build เสร็จจะอยู่ในโฟลเดอร์ `dist/`

## โครงสร้างโปรเจค

```
go-eat/
├── backend/                 # Go Backend API
│   ├── api/                # API handlers
│   │   ├── reccommend.go   # Recommendation endpoint
│   │   ├── route.go        # Route management
│   │   └── search.go       # Search endpoint
│   ├── model/              # Data models
│   ├── service/            # Business logic
│   │   └── googlemaps.go   # Google Maps integration
│   ├── .env                # Environment variables (ห้ามขึ้น Git!)
│   ├── go.mod              # Go dependencies
│   └── main.go             # Entry point
│
└── frontent/go-eat/        # React Frontend
    ├── src/
    │   ├── api/            # API client
    │   ├── components/     # React components
    │   │   ├── MapPreview.tsx
    │   │   ├── ResultCard.tsx
    │   │   └── SearchBar.tsx
    │   ├── services/       # Service layer
    │   └── types/          # TypeScript types
    ├── .env                # Environment variables (ห้ามขึ้น Git!)
    └── package.json        # Node dependencies
```

## API Endpoints

### Backend API

- `GET /` - Health check
- `GET /api/search` - ค้นหาร้านอาหาร
- `GET /api/recommend` - รับคำแนะนำร้านอาหาร

## คำเตือนด้านความปลอดภัย

⚠️ **สำคัญมาก:**
- **อย่า commit ไฟล์ `.env`** ขึ้น Git
- **อย่าแชร์ API Keys** ในที่สาธารณะ
- ตรวจสอบให้แน่ใจว่าไฟล์ `.gitignore` ทำงานถูกต้อง
- หากเผลอ push API Key ขึ้นไปแล้ว ให้ไปที่ Google Cloud Console และสร้าง API Key ใหม่ทันที

## การตรวจสอบว่าไฟล์ถูก ignore หรือไม่

```bash
# ตรวจสอบว่าไฟล์ .env ถูก ignore หรือไม่
git check-ignore backend/.env
git check-ignore frontent/go-eat/.env

# ดูไฟล์ที่จะถูก commit
git status
```

## License

[ระบุ License ของโปรเจค]

## ติดต่อ

[ระบุข้อมูลติดต่อ]
