# Yeongie Chatbot

Yeongie Chatbot là một trợ lý ảo AI chuyên hỗ trợ người dùng trong quá trình khám phá và tìm kiếm phim ảnh. Với giao diện tối giản, Yeongie mang đến trải nghiệm trò chuyện tự nhiên, giúp người dùng dễ dàng tra cứu thông tin điện ảnh, nhận đề xuất phim cá nhân hóa và giải đáp mọi thắc mắc về thế giới điện ảnh một cách mượt mà và trực quan.

## 🚀 Công nghệ sử dụng

### 🎨 Frontend (`apps/frontend`)
*   **Core:** React 19 + TypeScript + Vite
*   **Styling:** Tailwind CSS v4 (Cấu trúc giao diện tối giản, tập trung vào trải nghiệm xúc giác - tactile feedback)
*   **Routing:** React Router DOM v7 (Hỗ trợ Nested Routing & AuthLayout)
*   **Icons:** Lucide React
*   **Xác thực:** `@react-oauth/google` (Google Sign-In)

### ⚙️ Backend (`apps/backend`)
*   **Core:** Node.js + Express + TypeScript
*   **Cơ sở dữ liệu:** PostgreSQL (Neon) + Prisma ORM.
*   **AI Engine:** Google Generative AI (`@google/generative-ai`)
*   **Bảo mật:** JWT, `bcrypt`
*   **Validation:** Zod

---

## ✨ Tính năng MVP (Minimum Viable Product)

1.  **Xác thực người dùng (Authentication):**
    *   Hệ thống Đăng ký / Đăng nhập an toàn (JWT, mã hóa mật khẩu).
    *   Hỗ trợ đăng nhập nhanh thông qua tài khoản Google (OAuth).

2.  **Trợ lý ảo Phim ảnh (Core Chatbot):**
    *   Sử dụng mô hình ngôn ngữ Google Gemini để tư vấn, đề xuất và giải đáp thông tin điện ảnh.
    *   Hỗ trợ giao tiếp và trả về kết quả dưới dạng văn bản.

3.  **Quản lý phiên trò chuyện (Chat Session):**
    *   Lưu trữ và hiển thị lịch sử các đoạn chat theo thời gian (Hôm nay, Hôm qua,...).
    *   Tạo phiên trò chuyện mới nhanh chóng để bắt đầu chủ đề khác.
    *   Tìm kiếm linh hoạt để tra cứu lại nội dung từ các cuộc hội thoại cũ.

---

## 🛠 Hướng dẫn Cài đặt

Dự án yêu cầu `Node.js` (v20+) và trình quản lý gói `pnpm`.

1. **Cài đặt thư viện (Dependencies):** 
   Tại thư mục gốc của dự án, chạy lệnh:
   ```bash
   pnpm install
   ```

2. **Cấu hình môi trường (Environment Variables):**
   Di chuyển vào thư mục backend và copy file mẫu:
   ```bash
   cd apps/backend
   cp .env.example .env
   ```
   *(Điền đầy đủ các thông tin: Database URL, JWT Secret, Google Gemini API Key vào file `.env` vừa tạo)*

3. **Đồng bộ Cơ sở dữ liệu (Database):**
   Đảm bảo Database URL đã chính xác, sau đó chạy:
   ```bash
   npx prisma db push
   ```

---

## 🚀 Hướng dẫn Chạy dự án

Tại thư mục gốc của dự án, bạn có thể khởi chạy đồng thời cả Backend và Frontend bằng một lệnh duy nhất:

```bash
pnpm dev
```

Nếu bạn muốn chạy riêng lẻ từng phần ở các terminal khác nhau:
*   **Chạy Backend:** `pnpm run dev:backend`
*   **Chạy Frontend:** `pnpm run dev:frontend`

---

## 📂 Cấu trúc dự án (Monorepo Architecture)

Dự án được triển khai theo mô hình **Monorepo** (quản lý thông qua tính năng Workspace của `pnpm`). Việc đặt cả Frontend và Backend trong cùng một repository duy nhất mang lại các lợi ích:
- Dễ dàng khởi chạy toàn bộ dự án chỉ với một lệnh duy nhất ở thư mục gốc.
- Thống nhất môi trường phát triển và đồng bộ code giữa UI và API.

```text
chat-bot/
├── apps/
│   ├── backend/                     # Node.js / Express API
│   │   ├── prisma/schema.prisma     # Cấu trúc CSDL (User, Session,...)
│   │   └── src/
│   │       ├── services/chat.service.ts
│   │       └── index.ts
│   └── frontend/                    # React / Vite App
│       └── src/
│           ├── components/ui/       # Các UI Component dùng chung (Button, Input, Logo,...)
│           ├── layouts/             
│           │   └── AuthLayout.tsx   # Layout giữ khung cảnh 3D không bị load lại
│           └── pages/
│               ├── auth/            # LoginPage, RegisterPage, Form xác thực
│               └── chatbot/         # ChatPage, Sidebar, ChatInput
├── package.json                     # Root config (chứa các script khởi chạy song song)
├── pnpm-workspace.yaml              # Cấu hình định tuyến cho Monorepo
└── README.md
```