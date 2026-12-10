# Bé Giỏi Mọi Môn 🦉

Game học nhiều môn cho bé **Nic Sún Răng** và **Ny Đen Đen**, dẫn dắt bởi linh vật **Cú Bông**.

| Môn          | Thế giới     | Lớp | Theo sách                                         |
| ------------ | ------------ | --- | ------------------------------------------------- |
| 📖 Tiếng Anh | Đảo Chữ Cái  | 1–5 | Tiếng Anh Global Success (lớp 1 là phần ôn)       |
| 🧮 Toán      | Thành Phố Số | 1–3 | Mạch chủ đề Toán _Kết nối tri thức với cuộc sống_ |

Câu hỏi Toán được tạo ngẫu nhiên nên chơi mãi không lặp: đếm hình, nghe số, tính nhanh, điền số thiếu,
so sánh > < =, toán đố (nhân vật là Nic và Ny), xem đồng hồ, hình học, đo lường, tiền Việt Nam, phân số, số La Mã.
Mọi môn dùng chung cách chơi: chọn độ khó (9 / 6 / 3 giây), mỗi câu trả lời 1 lần, cuối lượt báo điểm + câu sai,
làm lại câu sai, Sổ ôn tập, chuỗi ngày học, huy hiệu, báo cáo bố mẹ.

Hình linh vật, biểu tượng môn và nền thế giới vẽ bằng Gemini (prompt ở `design/GEMINI_PROMPTS.md`),
xử lý xoá nền và nén thành `public/img/*.webp`.

Chơi online: https://quanvpit.github.io/learn-en-game/

## Tính năng

- Màn chào chọn bé đang chơi; lời khen hài hước theo tên từng bé; số sao lưu riêng từng bé.
- Chọn **Lớp 1 → Lớp 5**, mỗi lớp nhiều chủ đề; mỗi chủ đề có từ vựng, hình và hội thoại hỏi – đáp mẫu.
- Các trò chơi (đủ 4 kỹ năng):

| Trò               | Kỹ năng    | Cách chơi                                      |
| ----------------- | ---------- | ---------------------------------------------- |
| 📚 Học từ         | Làm quen   | Thẻ từ: hình, nghe từ + nghĩa, hội thoại mẫu   |
| 🎧 Nghe chọn hình | Nghe       | Nghe từ, chọn hình đúng                        |
| 📖 Đọc chọn hình  | Đọc        | Đọc từ / câu, chọn hình đúng                   |
| ✏️ Ghép chữ       | Viết       | Ghép chữ cái thành từ                          |
| 🧩 Xếp câu        | Câu        | Nghe câu, xếp các từ thành câu                 |
| ✍️ Điền từ        | Đọc – Viết | Chọn từ điền vào chỗ trống (lớp 3–5)           |
| 💬 Hỏi – Đáp      | Nghe – Đọc | Nghe câu hỏi, chọn câu trả lời đúng (lớp 3–5)  |
| 🎤 Nói từ         | Nói        | Bé nói, máy nghe và chấm %, tô xanh/đỏ từng từ |
| 🗣️ Nói câu        | Nói        | Như trên nhưng nói cả câu                      |
| 🏆 Thử thách      | Tổng hợp   | Trộn các kiểu câu hỏi                          |

- **Giọng đọc tạo sẵn** bằng [VieNeu-TTS](https://github.com/pnnbao97/VieNeu-TTS) (giọng "Thùy Dung", đọc cả tiếng Việt lẫn tiếng Anh) thành file âm thanh; câu nào chưa có file thì dùng giọng của máy.
- **Ôn tập Học kì 1 – Lớp 1** (Unit 1–8, theo đề cương): từ trọng tâm + mẫu câu từng unit (nghe, đọc, viết, nói) và phần Nói: trả lời câu hỏi của cô giáo.
- **Phần Nói**: nghe trực tiếp, chấm dễ tính cho trẻ; máy không nhận diện được thì thu âm cho bé nghe lại và bố mẹ chấm.
  Cần mở bằng Safari/Chrome (không mở trong Zalo/Facebook); iPhone/iPad cần bật _Đọc chính tả_.

## Công nghệ

React 18 · TypeScript · Vite · Tailwind CSS v4 · Vitest · ESLint + Prettier · GitHub Actions (tự deploy GitHub Pages)

## Cấu trúc dự án

```
LearnENGame/
├── .github/workflows/deploy.yml  # Tự kiểm tra + deploy khi đẩy code lên main
├── public/audio/                 # File giọng đọc + manifest.json (tạo bằng npm run audio:vieneu)
├── public/img/                   # Linh vật, biểu tượng môn, nền thế giới (webp)
├── design/GEMINI_PROMPTS.md      # Prompt tạo ảnh bằng Gemini
├── src/math/                     # Môn Toán: chủ đề lớp 1–3, bộ tạo câu hỏi, hình minh hoạ, màn chơi
├── src/data/subjects.ts          # Danh sách môn học (thêm môn mới ở đây)
├── scripts/gen-audio.ts          # Script tạo giọng đọc AI
├── src/
│   ├── main.tsx                  # Điểm khởi động
│   ├── index.css                 # Tailwind + màu, font, hiệu ứng dùng chung
│   ├── app/                      # Khung app: điều hướng, bé đang chơi, số sao
│   ├── screens/                  # Các màn hình: Welcome, Topics, Activities, Learn, Session
│   ├── games/                    # Các trò chơi: Choose, Build (ghép chữ/xếp câu), Fill, Qna, Speak
│   ├── components/               # Nút, thẻ, hình, pháo hoa, hội thoại…
│   ├── data/                     # Nội dung bài học
│   │   ├── grade1.ts … grade5.ts # Từ vựng + câu mẫu từng lớp
│   │   ├── lessons.ts            # Hàm tạo câu hỏi (hội thoại, điền từ, lựa chọn…)
│   │   ├── phrases.ts            # Lời khen, câu dẫn dắt; danh sách câu cần giọng đọc
│   │   ├── players.ts            # Các bé
│   │   └── activities.ts         # Các trò chơi
│   └── lib/                      # Giọng đọc, hiệu ứng âm thanh, nhận diện giọng nói, lưu trữ…
└── *.test.ts                     # Kiểm thử (Vitest), nằm cạnh file được kiểm tra
```

## Chạy trên máy

```bash
npm install
npm run dev        # mở http://localhost:5173
```

| Lệnh                   | Việc làm                                              |
| ---------------------- | ----------------------------------------------------- |
| `npm run build`        | Kiểm tra kiểu + build ra thư mục `dist/`              |
| `npm run test`         | Chạy kiểm thử                                         |
| `npm run lint`         | Kiểm tra lỗi code (ESLint)                            |
| `npm run format`       | Định dạng code (Prettier)                             |
| `npm run check`        | Typecheck + lint + test                               |
| `npm run audio:vieneu` | Tạo giọng đọc bằng VieNeu-TTS cho câu mới (đang dùng) |
| `npm run audio:mac`    | Tạo giọng đọc bằng giọng macOS cho câu mới            |
| `npm run audio`        | Tạo giọng đọc bằng Google Cloud TTS                   |

## Giọng đọc

**Cách đang dùng – VieNeu-TTS v3 Turbo (miễn phí, chạy trên máy, giấy phép Apache-2.0):**

1. Cài một lần (cần [uv](https://docs.astral.sh/uv/)): `uv venv .venv-vieneu --python 3.12 && uv pip install --python .venv-vieneu vieneu soundfile`
2. Chạy `npm run audio:vieneu` (chỉ tạo câu mới) hoặc `npm run audio:vieneu -- --force` (tạo lại tất cả, khoảng 40 phút trên Mac M1).
3. Đổi giọng: biến môi trường `VIENEU_VOICE_VI` / `VIENEU_VOICE_EN` (tên giọng có sẵn của VieNeu, vd "Trúc Ly"); mặc định "Thùy Dung".

**Cách cũ – giọng macOS:**

1. Tải giọng: System Settings → Accessibility → Read & Speak → System voice → Manage Voices
   (hoặc VoiceOver Utility → Speech → Voice → Customize…): **Ava (Premium)** và **Linh (Enhanced)**.
2. Trong `.env.local` (xem `.env.example`): `TTS_MAC_EN=Ava (Premium)` và `TTS_MAC_VI=com.apple.voice.enhanced.vi-VN.Linh`.
3. Chạy `npm run audio:mac` (chỉ tạo câu mới) hoặc `npm run audio:mac -- --force` (tạo lại tất cả, khi đổi giọng).

**Cách khác – Google Cloud TTS:** điền `GOOGLE_TTS_API_KEY` trong `.env.local` (cần tài khoản Google Cloud đã bật thanh toán), chạy `npm run audio`.

## Thêm / sửa bài học

Sửa file `src/data/gradeN.ts`. Mỗi chủ đề có:

- `words`: `[tiếng Anh, nghĩa, hình (emoji / số / mã màu), cụm dùng trong câu?]`
- `sentence(w)`: câu mẫu; `ask`: câu hỏi đi kèm (hoặc câu đáp nếu câu mẫu là câu hỏi).

Sau khi sửa: `npm run check` (kiểm thử sẽ báo nếu thiếu hình, trùng hình, câu sai định dạng…), rồi `npm run audio:mac` để tạo giọng cho câu mới.

## Cập nhật bản online

Đẩy code lên nhánh `main` → GitHub Actions tự kiểm tra, build và cập nhật trang (khoảng 1–2 phút).
