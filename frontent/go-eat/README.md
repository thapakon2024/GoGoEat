# Find My Route - แอปหาทางไปกินชาบู/หมูกระทะแบบเร็วที่สุด

## 🎯 คุณสมบัติ

- 🔍 **ค้นหาสถานที่** - พิมพ์ชื่อร้านหรือใช้ตำแหน่งปัจจุบัน
- 🚗 **คำนวณเส้นทาง** - แสดงเส้นทางสำหรับ รถยนต์, มอเตอร์ไซค์, เดิน, และรถสาธารณะ
- ⚡ **แนะนำพาหนะที่เร็วที่สุด** - ระบบจะแนะนำพาหนะที่ใช้เวลาน้อยที่สุด
- 🗺️ **แสดงแผนที่** - ดูเส้นทางบนแผนที่ Google Maps
- 📱 **เปิด Google Maps** - กดปุ่มเดียวเพื่อนำทางจริง

## 🚀 การติดตั้ง

### 1. ติดตั้ง dependencies

```bash
bun install
```

### 2. ตั้งค่า Google Maps API Key

1. ไปที่ [Google Cloud Console](https://console.cloud.google.com/)
2. สร้างโปรเจคใหม่หรือเลือกโปรเจคที่มีอยู่
3. เปิดใช้งาน APIs:
   - Maps JavaScript API
   - Places API
   - Directions API
   - Maps Embed API
4. สร้าง API Key
5. สำเนาไฟล์ `.env.example` เป็น `.env`:

```bash
cp .env.example .env
```

6. แก้ไขไฟล์ `.env` และใส่ API Key ของคุณ:

```env
VITE_GOOGLE_MAPS_API_KEY=your_actual_api_key_here
```

## 🏃‍♂️ วิธีใช้งาน

### Development Mode

```bash
bun run dev
```

เปิดเบราว์เซอร์ไปที่ `http://localhost:5173`

### Production Build

```bash
bun run build
```

### Preview Production Build

```bash
bun run preview
```

## 📁 โครงสร้างโปรเจค

```
src/
├── components/
│   ├── SearchBar.tsx       # คอมโพเนนต์ค้นหาสถานที่
│   ├── ResultCard.tsx      # การ์ดแสดงข้อมูลเส้นทาง
│   └── MapPreview.tsx      # แสดงแผนที่
├── services/
│   └── googleMapsService.ts # เชื่อมต่อ Google Maps API
├── types/
│   ├── index.ts            # Type definitions
│   └── global.d.ts         # Global types
├── App.tsx                 # Main component
├── main.tsx               # Entry point
└── index.css              # Global styles
```

## 🛠️ เทคโนโลยีที่ใช้

- **React** 18 + **TypeScript** - UI Library และ Type Safety
- **Vite** - Build Tool
- **Material-UI** (MUI) - Component Library
- **Google Maps APIs** - Maps, Places, Directions
- **Bun** - Package Manager และ Runtime

## 📝 การใช้งานพื้นฐาน

1. **ค้นหาร้าน**: พิมพ์ชื่อร้านในช่องค้นหา หรือกดปุ่มใช้ตำแหน่งปัจจุบัน
2. **ดูข้อมูล**: ระบบจะแสดงเวลาและระยะทางสำหรับแต่ละพาหนะ
3. **เลือกพาหนะ**: เส้นทางที่เร็วที่สุดจะมีป้าย "เร็วที่สุด!"
4. **นำทาง**: กดปุ่ม "เปิด Google Maps" เพื่อเริ่มนำทาง

## 🔧 การปรับแต่ง

### เปลี่ยนสีธีม

แก้ไขใน `src/App.tsx`:

```typescript
const theme = createTheme({
  palette: {
    primary: {
      main: '#FF6B35', // เปลี่ยนสีหลัก
    },
    secondary: {
      main: '#4ECDC4', // เปลี่ยนสีรอง
    },
  },
});
```

## 📱 Browser Support

- Chrome (แนะนำ)
- Firefox
- Safari
- Edge

## 📄 License

MIT License

---

## React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
