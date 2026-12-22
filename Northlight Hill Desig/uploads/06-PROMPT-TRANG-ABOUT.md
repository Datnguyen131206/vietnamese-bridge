# PROMPT · TRANG ABOUT — Vietnamese Bridge Edmonton

Thiết kế và code trang `/about` thành một file chạy được: `06-about-page.html`.

**Đọc trước, đây là nguồn sự thật duy nhất:** `02` §1.1a (sứ mệnh, lý do tên "Bridge") · §1.2 (định vị, 3 trụ cột) · §4.3 (số liệu kỹ thuật) · §5 (chính sách) — `03` §8 (AI slop checklist) — `05-landing-page.html` (copy nguyên khối `:root` và các class `.btn` `.badge` `.eyebrow` `.facts` `.card-badge`).

## Cấu trúc trang

| # | Block | Nội dung |
|---|---|---|
| 1 | Hero split | Chữ trái + lưới ảnh bất đối xứng phải. CTA `Book a tour` + `.btn-media` "See the rain plan" |
| 2 | Sứ mệnh | Câu §1.1a: *"We provide a beautiful setting for the services that need one — and in doing so, help the event-services industry in Edmonton and Alberta grow."* + khung video ⬜ *"a real event, in the rain"* |
| 3 | Ba trụ cột (đánh số, nền `b-alt`) | ① Close to the city ② Rain doesn't cancel anything (glasshouse 6.000 sq ft, 160 chỗ; tháng 6 mưa nhiều nhất Edmonton 70–94 mm) ③ Open vendors, one event per day |
| 4 | Why "Bridge" | Bắc cầu giữa người cần bối cảnh và bối cảnh; và giữa cộng đồng người Việt với ngành dịch vụ sự kiện Alberta |
| 5 | The site (nền `b-dark`) | Bảng §4.3: 15 acres · glasshouse 100×60 ft · ridge 5.5 m · 250 ngoài trời / 160 ngồi trong · 100 kW · generator 60 kW · 6 washroom · 110 parking · 300 Mbps · vendor vào 8:00 AM. Ghi chú "pre-construction estimates". Dòng ranh giới riêng tư. |
| 6 | Pull-quote | **Trích điều khoản thời tiết §5.3**, không phải testimonial. Dưới quote: 4 mốc `7 ngày · 48 giờ · 10:00 AM chốt · ≤90 phút chuyển đổi` |
| 7 | 3 card trang con | Glasshouse · Rain Plan · 360° Tour |
| 8 | Dành cho ai (`b-alt`) | Photographers (thuê theo giờ, 8 góc chụp + giờ vàng theo tháng) · Couples (trọn ngày, vendor tự chọn) · Community organisations (dòng C, nằm trong tên pháp lý) |
| 9 | CTA card tối | *"Come walk the site before you decide anything."* → Book a tour |
| 10 | Ba lối ra | Community event → `/reserve` · Vendor → `/vendors` · Hourly shoot → `/photoshoots` |

Header/footer lấy nguyên từ `05`: nav Home · About · Gallery · Events ▾ · switcher `English · Français · 中文 · Tiếng Việt` (không dùng cờ) · mobile action bar.

## Luật nội dung

- **Không bịa số.** Số chưa đo (drive time, số ô cắm trại) → để `⬜ [cần đo]`.
- **Không bịa lịch sử** — tổ chức đang ở Phase 0, viết ở thì hiện tại/tương lai.
- **Không bịa testimonial** — chưa có khách thật.
- Địa chỉ ở **Sturgeon County**, không viết "in Edmonton".
- Nav dùng **Vietnamese Bridge Edmonton**; tên pháp lý đầy đủ **Vietnamese Community Bridge Society of Edmonton** ở `<title>`, đoạn mở đầu, footer, schema.
- Cấm copy hoa mỹ: *unforgettable moments, dream day, we believe, creating impact*. Brand này bán số liệu.
- Ảnh: chưa có ảnh thật → khung `--img-bg` khóa `aspect-ratio` + comment ghi rõ góc chụp/mùa/giờ (§4.4). **Không stock.**

## Luật thị giác

Một accent duy nhất **Sky** (`--action:#0B6E99`) — không dùng palette cream/đen của reference. Newsreader (display, `line-height` ≥1.08) + Plus Jakarta Sans 17px. Radius 3 tầng: interactive = pill · container = 20px · hero/dải/bảng = 0. Nút 56px có badge tròn cuối. ≤4 eyebrow/trang. **1 CTA chính duy nhất.** Phân tách section bằng nền luân phiên, không bằng `<hr>`. Cấm: gradient trang trí, glassmorphism, bo góc hero/bảng, fade-in mọi đoạn, icon generic, chữ xám nhạt, `width`/`height` cố định trên nút và card.

## Kỹ thuật

Một file HTML+CSS+JS inline, 0 giá trị màu/radius hardcode. Google Fonts subset `vietnamese`+`latin-ext`, icon Phosphor có nghĩa thật. Schema `Organization` + `Place`. Responsive 360/768/1080/1440 — bảng số liệu mobile chuyển thành cặp label/value dọc, không scroll ngang.

## Nghiệm thu

Contrast ≥4,5:1 (chữ thường) / ≥3:1 (viền interactive), ghi số đo trong comment · Tab đi hết mọi thành phần · `prefers-reduced-motion` tắt transform · test đổi 1 heading sang tiếng Pháp và 1 sang tiếng Việt có dấu, không vỡ layout, không cắt dấu · liệt kê mọi ô `⬜` còn thiếu ở cuối.
