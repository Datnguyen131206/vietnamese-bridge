# DESIGN SYSTEM
## Vietnamese Bridge Edmonton · Sturgeon County, AB

> **Tên brand chính thức:** Vietnamese Community Bridge Society of Edmonton
> **Tên rút gọn dùng cho website / header / domain:** Vietnamese Bridge Edmonton
> **Địa chỉ:** #4 24311 Twp Rd 552, Sturgeon County, AB T8T 1P5, Canada

---

# v1.3 - ĐỔI FONT DISPLAY SANG SERIF

**Vì sao:** brief đổi từ "premium-consumer venue" sang "hội đoàn cộng đồng", và yêu cầu mới là **sang trọng + đáng tin cậy**. Sans display phục vụ vế đầu, không phục vụ vế sau.

| Thay đổi | Cũ (v1.2) | Mới (v1.3) |
|---|---|---|
| Display / heading | Bricolage Grotesque | **Newsreader** (serif, `opsz` 6–72, có italic thật) |
| Body / UI | Plus Jakarta Sans | **Plus Jakarta Sans** — không đổi, có lý do ở §3.3 |
| Wordmark | Bricolage Grotesque | **Bricolage Grotesque** — giữ nguyên, nhưng subset qua `?text=` (~3 KB) |
| Trục `wdth` | dùng ở h1/h2/h3, `.accent`, `.logo` | Newsreader không có `wdth`. Đã gỡ khỏi mọi rule display. Chỉ `.logo` còn giữ. |
| `.accent` trong hero | giả lập tương phản bằng `'wdth' 76` | **italic vẽ thật** của Newsreader |
| `line-height` display | 1.02–1.03 | **≥ 1.08** — dấu tiếng Việt trên serif cần chỗ, xem §3.5 |
| Chữ số | tất cả dùng display | **tách đôi**: số biên tập = serif, số calculator = sans + `tabular-nums`. Quy tắc mới ở §3.4b |

**Đã loại bằng dữ liệu, không bằng cảm tính:** Instrument Sans (cặp đôi kinh điển của Newsreader) — metadata Google Fonts xác nhận **không có subset `vietnamese`**.

**Phiên bản:** 1.2 · **Ngày:** 05/08/2026
**Nguồn ràng buộc:** `02-KE-HOACH-KINH-DOANH-BAN-TAM-THOI.md`
**File đi kèm:** `03b-design-tokens.json` · `03c-COMPONENT-AUDIT-VA-REDESIGN.md` · `05-landing-page.html`

---

> ## ⚠️ v1.1 - BA THAY ĐỔI PHÁ VỠ SO VỚI v1.0
>
> Tài liệu dưới đây **vẫn là v1.0** ở phần lý luận (màu, font, lý do chọn). Ba mục sau đã bị **thay thế** sau khi chạy audit `design-taste-frontend`. Chi tiết đầy đủ + số đo contrast ở `03c-COMPONENT-AUDIT-VA-REDESIGN.md`.
>
> | # | v1.0 nói | v1.1 dùng | Vì sao |
> |---|---|---|---|
> | 1 | **Font heading: Fraunces** | **Bricolage Grotesque** (variable sans, trục `opsz` + `wdth`, subset `vietnamese` đã xác minh) | Fraunces là serif, và brief này là premium-consumer nên phải dùng **sans display**. Fraunces cũng nằm trong danh sách font mà công cụ audit ban tên cụ thể. Body vẫn là **Plus Jakarta Sans**. |
> | 2 | **Neutral warm (`stone`) + accent phụ `ember` clay** | **Neutral cool (`n`) + accent DUY NHẤT là Sky** | `#A15A2E` nằm đúng họ clay/brass bị ban cho brief premium-consumer, và có 7 màu accent trên một trang là vi phạm Color Consistency Lock. Warmth giờ đến từ **ảnh golden hour**, không từ màu UI. |
> | 3 | **Overlay: scrim phẳng ≥52%** | **Gradient đạt ≥88% tại dải chữ, hoặc plate đục** | **v1.0 tính sai.** Scrim 52% trên vùng ảnh trắng cho chữ trắng chỉ **1,90:1**, fail AA nặng. Cần ≥88% mới đạt. Ảnh Edmonton đầy trời trắng và tuyết nên đây không phải ngoại lệ. |
>
> Ngoài ra: **viền component tương tác nâng lên `n-500`** (v1.0 dùng `stone-300` = 1,58:1, fail yêu cầu 3:1 của WCAG cho viền component).
>
> **Bảng token đang dùng thật** nằm trong `:root` của `05-landing-page.html` và trong `03b-design-tokens.json`.

---

# v1.2 - CẤU TRÚC LẤY TỪ REFERENCE BOARD (LUXE Salon)

Lấy **hình dạng, khoảng cách, typography**. **Không lấy màu** - palette Sky giữ nguyên.

## Đã lấy

| # | Pattern trong ảnh | Áp vào đây | Vì sao đáng lấy |
|---|---|---|---|
| 1 | **Nút pill + badge tròn ở cuối** ("Book Appointment", "Book Your Appointment", "Choose Date & Time") | `.btn` + `.badge` - 4 variant, badge = 0,64 × chiều cao nút | Đây là move đặc trưng nhất của reference. Badge không chỉ để đẹp: nó **báo cho người dùng biết nút dẫn đi đâu**, và nó tạo điểm neo thị giác để padding rộng không đọc thành khoảng trống vô nghĩa. |
| 2 | **Disc tròn đặc + nhãn trần** ("Watch Our Studio") | `.btn-media` | Pattern đúng cho hành động "xem" thay vì "đi tới". Mình dùng cho "See the rain plan" trong hero. |
| 3 | **Divider dọc mảnh bên trong card** (card stats 3 số, bar tiện ích 4 mục) | `.trust-bar` và `.facts` | Chính skill cũng ưu tiên cách này: *"dùng card CHỈ khi elevation thể hiện hierarchy thật, còn lại nhóm bằng `border-t`, `divide-y`, hoặc khoảng trắng."* Reference làm đúng vậy - một khối, chia bằng đường kẻ, không phải 4 card rời. |
| 4 | **Bar filled bo pill, có icon, nằm đè lên mép ảnh** (bar dưới hero) | `.trust-bar` với `margin-top: -3rem`, `z-index: 2` | Neo hero xuống, và biến 4 dòng chữ khô thành một khối có trọng lượng. |
| 5 | **Badge icon tròn treo ở góc card** (widget "Book Your Slot") | `.card-badge` | Báo "card này là một công cụ, không phải một đoạn text". Dùng trên calculator và trên plate "10:08 PM". |
| 6 | **Nút tròn hoàn hảo cho hamburger** | `.burger` 52px, fill `bg-alt` | |
| 7 | **Padding nút rất rộng, nút cao** | 48px → **56px** mặc định, `lg` = 68px, padding-left 2rem | Reference nút chunky. Cũng tốt cho vùng chạm và cho nhóm khách lớn tuổi. |
| 8 | **Eyebrow tracking rất rộng + glyph dẫn đầu** ("✦ WHERE BEAUTY MEETS ARTISTRY") | `.eyebrow` tracking `.16em` → **`.24em`**, thêm slot icon Phosphor | Vẫn giữ hạn mức 4 eyebrow/trang. |
| 9 | **Nhấn một từ trong headline bằng màu accent** ("every day.") | `.accent` | Xem "Đã đổi cách làm" dưới. |
| 10 | **Select có chevron riêng, bo pill** | `select` với `appearance:none` + chevron CSS | Select mặc định của trình duyệt phá vỡ hệ thống hình dạng. |

## Đã lấy nhưng đổi cách làm

| Pattern trong ảnh | Mình làm gì | Vì sao |
|---|---|---|
| **Headline serif contrast cao** (kiểu Didone) | **Không lấy.** Giữ Bricolage Grotesque, chỉ tăng cỡ và siết leading. | Venue cưới là ngành **bội thực serif** nhất trên internet. Mọi venue ở Edmonton đều dùng serif. Dùng sans display chính là thứ khiến brand trông như *được thiết kế* chứ không phải *lấy từ template*. Mình đã bỏ Fraunces ở v1.1 vì lý do này, quay lại serif giờ là đi lùi. <br><br>⚠️ **ĐÃ ĐẢO NGƯỢC Ở v1.3.** Lập luận trên đúng khi brief là *venue cưới thương mại*. Brief giờ là *hội đoàn cộng đồng*, và ở brief đó serif không còn là "giống mọi venue cưới" mà là "giống một tổ chức đã tồn tại lâu năm" — chính xác là thứ cần. Xem khối v1.3 ở đầu file và §3.2. |
| **Từ nhấn bằng font script/handwriting** | **Đổi thành cùng-một-family, tương phản bằng trục `wdth` + `wght`**: headline `wght 500 / wdth 96`, từ nhấn `wght 300 / wdth 76` + màu `sky-700` | Hai lý do cứng: ① skill cấm chèn family thứ hai vào headline chỉ để tạo điểm nhìn; ② **font script gần như chắc chắn không có Vietnamese** - mà 4 ngôn ngữ là ràng buộc không thương lượng. Bricolage cũng **không có italic** (mình đã kiểm tra: chỉ có 7 weight, toàn bộ `normal`), nên italic cùng family cũng không khả dụng. Trục `wdth` là công cụ family này *thực sự có* để làm việc đó. `sky-700` trên `n-50` = 7,61:1. |
| **Nhãn 2 dòng trong bar tiện ích** ("Premium / Products") | 1 dòng, `white-space: nowrap` | 2 dòng trong một pill hẹp đọc chật. |

## Đảo ngược so với v1.1: radius

v1.1 khóa **radius 0 toàn bộ**. Giờ đổi. Cần nói rõ vì sao đây không phải tùy hứng:

Quy tắc của skill là **nhất quán**, không phải **vuông**. Nó cho phép hệ nhiều tầng miễn là có luật viết ra và tuân thủ mọi nơi - chính skill nêu ví dụ *"buttons are full-pill, cards are 16px, inputs are 8px"*.

**Luật của Vietnamese Bridge Edmonton, 3 tầng:**

| Tầng | Radius | Áp cho |
|---|---|---|
| **INTERACTIVE** | `--r-pill` **999px** | nút, chip, input, select, tag, disc icon, hamburger, badge |
| **CONTAINER** | `--r-card` **20px** | card, bento, plate, ảnh trong grid, map, callout, hint |
| **STRUCTURAL** | `--r-flat` **0** | hero, dải full-bleed, bảng |
| *ngoại lệ ghi rõ* | `--r-grip` **2px** | **chỉ** tay cầm comparison slider |

Đã verify trong code: **0 giá trị radius hardcode**, chỉ 4 token, `pill` 13×, `card` 11×, `flat` 3×, `grip` 2×.

Vì sao pill hợp với brand này dù nó là venue ngoài trời chứ không phải salon: pill chỉ dành cho **hành động**. Phần nội dung nặng thông tin (bảng giá, bảng số liệu kỹ thuật, dải 6 con số) vẫn vuông và thẳng. Nên "chúng tôi có máy phát 60 kW" không bị mềm đi - chỉ có nút bấm là mềm.

## Contrast của badge, đã đo hết

| Variant | Pill | Badge | Icon trong badge | Tỷ lệ |
|---|---|---|---|---|
| primary light | `sky-600` | trắng | `sky-600` | **8,23** ✅ |
| primary dark | `sky-300` | `sky-900` | `sky-300` | **8,21** ✅ |
| secondary | trong suốt, viền `n-500` | `ink` đặc | `bg` | **17,13** ✅ |
| inverse (trên dải tối) | trắng | `sky-900` | trắng | **14,28** ✅ |
| onDark | trong suốt, viền trắng/55 | trắng | `sky-900` | **14,28** ✅ |
| media disc | - | `ink` đặc | `bg` | **17,13** ✅ |

Badge dịch `translateX(3px)` khi hover, disc `scale(1.06)`. Cả hai tắt dưới `prefers-reduced-motion`.

---

# 1. BRAND FOUNDATION

## 1.1. Tên & Định vị

| | |
|---|---|
| **Tên** | Vietnamese Bridge Edmonton |
| **Wordmark** | `VIETNAMESE BRIDGE EDMONTON` - chữ hoa, tracking 0.15em, **Bricolage Grotesque 600** ở `wdth 92 / opsz 14`, kèm mark hình nhà kính 22px |
| **Tagline** | *Open vendors. Rain-proof. Yours for the day.* |
| **Một câu** | Edmonton's hilltop venue - bring your own caterer, and never worry about rain. |

## 1.2. Năm tính từ định hướng thị giác

| Tính từ | Nghĩa cụ thể trong thiết kế | Điều KHÔNG làm |
|---|---|---|
| **Northern** (phương bắc) | Ánh sáng lạnh, trong, cao. Khoảng trắng nhiều. Bảng màu lấy từ trời và tuyết. | Không dùng tông vàng-nâu-cam kiểu "rustic barn" của mọi venue Alberta khác |
| **Clear** (rõ ràng) | Số liệu cụ thể thay vì tính từ. Giá hiển thị. Một CTA mỗi trang. | Không copy hoa mỹ, không "unforgettable moments" |
| **Grounded** (mộc, có thật) | Ảnh thật. Chất liệu gỗ - vải bố - kính - thép. Bóng đổ mềm và thấp. | Không render 3D, không stock ảnh nước ngoài, không glassmorphism |
| **Warm at the edges** (ấm ở viền) | Nền là warm neutral (ngả kem), không phải xám lạnh. Một điểm nhấn ấm (ember) dùng rất tiết chế. | Không lạm dụng màu ấm - chỉ dùng ở accent, không dùng làm nền lớn |
| **Roomy** (thoáng) | Spacing lớn, line-height rộng, ít viền. Ranh giới bằng khoảng trắng, không bằng đường kẻ. | Không nhồi nhét, không card có viền ở mọi nơi |

## 1.3. Ràng buộc bắt buộc (rút từ kế hoạch kinh doanh)

| Ràng buộc | Nguồn | Hệ quả thiết kế |
|---|---|---|
| **4 ngôn ngữ EN / FR / ZH / VI** | Kế hoạch 7.2 | Font phải có Vietnamese subset + fallback Hán tự. **Không set chiều rộng cố định cho nút và tiêu đề** - FR dài hơn EN ~15-20%, ZH ngắn hơn ~40%. |
| **Chữ đặt trên ảnh phong cảnh sáng** | Hero mọi trang | Cần hệ thống overlay chuẩn hóa, không tùy hứng từng hero. Đây là chỗ dễ fail contrast nhất. |
| **Site sống bằng ảnh & video** | Gallery, Real Weddings | Cần aspect-ratio scale làm token. Mọi khung ảnh phải khóa tỷ lệ (chống CLS). |
| **Người đọc gồm bố mẹ lớn tuổi** | Persona P1 | Body ≥17px. Không dùng chữ xám nhạt cho nội dung quan trọng. Không weight 300 cho body. |
| **Chuyển đổi diễn ra trên mobile** | Kế hoạch 1.3 | Thanh dính mobile là component cấp 1, không phải bổ sung sau. |
| **4 dòng dịch vụ giọng khác nhau** | Kế hoạch 2.1-2.4 | Mỗi dòng có 1 accent phụ, nhưng **dùng chung nền, chữ, spacing** - nếu không sẽ thành 4 website. |
| **Bảng số liệu kỹ thuật xuất hiện nhiều** | Trang Venue, Corporate | Cần component data table thiết kế tử tế, không để mặc định. |
| **Nhiều accordion** | Policies, FAQ | Accordion phải có anchor link để gửi được từng mục cho khách. |
| **Bốn mùa cực khác biệt** | Kế hoạch 2.6 | Palette phải hoạt động với cả ảnh hè xanh và ảnh đông tuyết trắng. |

---

# 2. MÀU SẮC - QUYẾT ĐỊNH & LÝ DO

## 2.1. Phân tích 3 bảng màu bạn đưa ra

Mình đã tính contrast ratio thật cho cả ba:

| Bảng màu | Mã | vs trắng | vs chữ đậm `#14202B` |
|---|---|---|---|
| **05 Dreamy Periwinkle** | `#E7D8FF` | 1,34 ❌ | 12,32 ✅ |
| | `#B8C0FF` | 1,75 ❌ | 9,46 ✅ |
| **06 Mint Lagoon** | `#DFF6F0` | 1,13 ❌ | 14,61 ✅ |
| | `#6DD5C4` | 1,76 ❌ | 9,41 ✅ |
| **03 Ocean Breeze** | `#DFF7FF` | 1,11 ❌ | 14,86 ✅ |
| | `#7FCDFF` | 1,74 ❌ | 9,50 ✅ |

### Kết luận kỹ thuật quan trọng nhất

**Cả ba bảng màu đều không dùng được làm màu nút với chữ trắng, và không dùng được làm màu chữ trên nền trắng.** Contrast chỉ 1,1-1,8:1, trong khi WCAG AA yêu cầu 4,5:1 cho chữ thường và 3:1 cho chữ lớn.

Nhưng **cả ba đều tuyệt vời khi đặt chữ đậm lên trên** (9,4-14,9:1 - vượt cả AAA).

→ Nghĩa là: chúng là **màu bề mặt (surface)**, không phải màu hành động (action). Đây không phải khuyết điểm của bảng màu - chỉ là bảng màu chưa đủ. Cần bổ sung một sắc đậm cùng hệ màu để làm nút và link.

## 2.2. Bảng màu mình chọn: **03 Ocean Breeze** - và tại sao

### Lý do 1 - Đây là màu thật của sản phẩm

Sản phẩm bạn bán là **trời**. Một khuôn viên trên đồi ở Alberta, không gian mở, tầm nhìn xa - màu chi phối mọi tấm ảnh của bạn sẽ là màu trời. Chọn sky blue nghĩa là UI **hòa với ảnh** thay vì đánh nhau với ảnh.

Đây không phải lập luận thẩm mỹ, nó là lập luận vận hành: bạn sẽ có hàng trăm tấm ảnh khách gửi về, không kiểm soát được tông màu của chúng. Palette nào gần màu nền tự nhiên nhất thì palette đó dễ sống nhất.

### Lý do 2 - Nó là màu bù tự nhiên của cỏ xanh và ánh sáng vàng

Hai màu chi phối ảnh của bạn: **xanh cỏ** và **vàng golden hour**.

| Bảng màu | Vấn đề với ảnh của bạn |
|---|---|
| **Periwinkle** `#B8C0FF` | Có sắc tím. Tím + vàng golden hour là cặp đối lập lệch - cả hai trông đục. Tím cũng đọc ra "beauty / wellness / SaaS", không đọc ra "ngoài trời". |
| **Mint** `#6DD5C4` | Nằm gần xanh cỏ trên bánh xe màu (hue ~168° vs cỏ ~110°). Hai màu cùng vùng cạnh tranh nhau → UI làm cỏ trông xỉn, cỏ làm UI trông nhạt. |
| **Sky** `#7FCDFF` | Hue ~200°. Là **màu bù của xanh cỏ-vàng**. Đây là cặp đã có sẵn trong tự nhiên → mắt đọc là "đúng", không cần học. |

### Lý do 3 - Nó là bảng màu duy nhất sống được qua mùa đông Edmonton

Kế hoạch kinh doanh dựa vào việc **bán được sự kiện tháng 11-3** (nhà kính có sưởi, year-end party, cưới mùa đông). Nghĩa là website phải trưng ảnh tuyết.

- **Sky blue trên nền tuyết:** đúng. Bóng tuyết trong ảnh thật vốn có sắc xanh lam. Palette và ảnh cùng một hệ.
- **Mint trên nền tuyết:** trông bệnh, hơi ngả sang xanh y tế.
- **Periwinkle trên nền tuyết:** mất bão hòa, thành xám tím nhợt.

Đây là lý do quyết định nhất - nó gắn với mô hình doanh thu, không phải gắn với sở thích.

### Lý do 4 - Sắc nhạt của nó gần như là màu trắng

`#DFF7FF` là một màu trắng ngả lạnh. Có thể dùng làm **cả mảng lớn** mà website không trở thành "website màu xanh". `#E7D8FF` (periwinkle nhạt) ở diện tích lớn sẽ đọc rõ ra màu tím - quá nhiều tính cách cho một màu nền.

### Điều mình không đồng ý với chính lựa chọn này

Cần nói rõ để bạn cân nhắc: **sky blue là màu an toàn nhưng không phải màu khác biệt nhất.** Nó phổ biến trong ngành y tế, du lịch, và SaaS. Nếu dùng sky blue một mình, site sẽ đúng nhưng nhạt.

Cách giải: **sky blue làm bề mặt, không làm nhân vật chính.** Nhân vật chính là:
- **warm neutral** (`stone`) cho toàn bộ nền - đây là thứ tạo cảm giác "mộc, ấm"
- **ink đậm** cho chữ - tạo độ tương phản editorial
- **một điểm nhấn ember ấm** dùng cực tiết chế (dưới 5% diện tích) - đây là thứ khiến site không giống bất cứ site sky-blue nào khác

Tỷ lệ đề xuất: **60% warm neutral · 25% ink · 10% sky · 5% ember.**

## 2.3. Bảng token màu đầy đủ

### Sky - màu thương hiệu (lấy từ Ocean Breeze, mở rộng thành thang 10 bước)

| Token | Hex | Dùng ở đâu |
|---|---|---|
| `--sky-50` | `#F2FBFF` | Nền section nhạt nhất |
| `--sky-100` | `#DFF7FF` | ← **màu bạn chọn.** Nền section, wash sau card, nền badge |
| `--sky-200` | `#BFEDFF` | Viền của surface sky, hover của nền nhạt |
| `--sky-300` | `#7FCDFF` | ← **màu bạn chọn.** Điểm nhấn đồ họa, gạch chân trang trí, fill icon lớn, **không dùng cho chữ** |
| `--sky-400` | `#3FAEE8` | Focus ring, đường phân cách nhấn |
| `--sky-500` | `#1B8FCC` | Hover của link |
| `--sky-600` | `#0B6E99` | **Màu hành động chính** - nút primary, link. Trắng trên nền này = 5,67:1 ✅ |
| `--sky-700` | `#085572` | Hover của nút primary. Trắng = 8,23:1 ✅ |
| `--sky-800` | `#073F55` | Nền section đậm, footer |
| `--sky-900` | `#0A2E3D` | Nền đậm nhất |

### Stone - warm neutral (nhân vật chính, chiếm 60% diện tích)

| Token | Hex | Dùng ở đâu |
|---|---|---|
| `--stone-50` | `#FBF9F6` | **Nền trang mặc định** (không dùng trắng thuần - quá lạnh) |
| `--stone-100` | `#F4F1EC` | Nền section thay thế, nền card |
| `--stone-200` | `#E7E2D9` | Viền, đường phân cách |
| `--stone-300` | `#D2CBBE` | Viền nhấn, trạng thái disabled |
| `--stone-400` | `#A8A093` | Placeholder, icon phụ |
| `--stone-500` | `#7D7568` | ⚠️ **Chỉ dùng trên nền trắng thuần** (4,55:1 ✅ AA). Trên `--stone-50` chỉ còn **4,33:1 → fail AA**. Nền trang mặc định là `stone-50`, nên trong thực tế **hãy dùng `--stone-600`** cho chữ phụ. |
| `--stone-600` | `#5C5549` | **Chữ phụ (secondary text)** - 7,37:1 ✅ AAA |
| `--stone-700` | `#423C33` | Chữ nhấn trên nền sáng |
| `--stone-800` | `#2A251F` | Nền đậm ấm |
| `--stone-900` | `#171410` | Nền đậm nhất ấm |

### Ink - chữ

| Token | Hex | Contrast | Dùng ở đâu |
|---|---|---|---|
| `--ink` | `#14202B` | 16,52:1 trên trắng ✅ AAA | **Toàn bộ heading và body.** Là near-black ngả lạnh, cùng hệ hue với sky → cảm giác chủ đích |
| `--ink-soft` | `#3C4A57` | 9,09:1 ✅ AAA | Chữ phụ trên nền sky |

### Ember - điểm nhấn ấm (dưới 5% diện tích)

| Token | Hex | Contrast | Dùng ở đâu |
|---|---|---|---|
| `--ember-100` | `#F7E4D2` | - | Nền badge "Peak season", wash của khối golden hour |
| `--ember-300` | `#E8A76B` | - | Đồ họa, icon, **không dùng cho chữ** |
| `--ember-600` | `#A15A2E` | 5,23:1 trên trắng ✅ AA | Chữ nhấn, số liệu, nút phụ có chữ trắng |
| `--ember-700` | `#80441F` | 7,60:1 ✅ AAA | Hover của ember-600 |

> **Vì sao có ember:** nó là màu của golden hour và của lửa fire pit - hai thứ bán được nhất của bạn. Nó cũng là thứ duy nhất phá được vẻ "y tế" của sky blue. Nhưng dùng nhiều sẽ thành rustic barn generic → giới hạn nghiêm ngặt dưới 5%.

### Semantic - trạng thái

| Token | Hex | Dùng ở đâu |
|---|---|---|
| `--available` | `#1E7A54` | Ngày trống trên calendar. Trắng trên nền này ✅ |
| `--available-bg` | `#E3F3EB` | Nền ô ngày trống |
| `--holding` | `#A15A2E` | Ngày đang giữ chỗ (= ember-600) |
| `--holding-bg` | `#F7E4D2` | Nền ô đang giữ chỗ |
| `--booked` | `#7D7568` | Ngày đã đặt (= stone-500) |
| `--booked-bg` | `#E7E2D9` | Nền ô đã đặt |
| `--closed` | `#A8A093` | Ngày không nhận |
| `--error` | `#B0261C` | Lỗi form. Trắng ✅ |
| `--error-bg` | `#FBEAE8` | |
| `--success` | `#1E7A54` | |

> **Lưu ý accessibility:** 4 trạng thái calendar **không được** chỉ phân biệt bằng màu. Mỗi trạng thái phải có thêm **nhãn chữ** (Available / On hold / Booked / Closed) và **pattern hoặc icon**. Người mù màu chiếm ~8% nam giới - trong 150 khách mời thì con số đó không nhỏ.

### Accent theo dòng dịch vụ

Dùng **chỉ** cho: badge danh mục, gạch chân tiêu đề trang dịch vụ, viền trái của card. **Không** dùng cho nút hay nền lớn.

| Dòng | Token | Hex | Lý do |
|---|---|---|---|
| A - Weddings | `--line-a` | `#7FCDFF` (sky-300) | Màu chủ đạo - dòng chính |
| B - Glamping | `--line-b` | `#1E7A54` (green) | Cây cối, đêm, tự nhiên |
| C - Photoshoots | `--line-c` | `#E8A76B` (ember-300) | Golden hour |
| D - Corporate | `--line-d` | `#085572` (sky-700) | Đậm, nghiêm túc hơn |

## 2.4. Hệ thống overlay cho chữ trên ảnh - **component quan trọng nhất**

Đây là chỗ 90% venue website fail accessibility. Chuẩn hóa bằng 4 biến thể, **không tùy hứng từng hero**.

| Biến thể | CSS | Dùng khi |
|---|---|---|
| `.ov-scrim-bottom` | `linear-gradient(180deg, transparent 30%, rgba(10,46,61,.78) 100%)` | Hero có chữ ở đáy. Mặc định. |
| `.ov-scrim-full` | `rgba(10,46,61,.52)` | Hero có chữ giữa, ảnh nhiều chi tiết |
| `.ov-scrim-side` | `linear-gradient(90deg, rgba(10,46,61,.80) 0%, transparent 65%)` | Chữ căn trái, ảnh có chủ thể bên phải |
| `.ov-plate` | Khối nền `rgba(251,249,246,.94)`, chữ `--ink` | Khi ảnh quá sáng (tuyết, trời trắng) - overlay tối không đủ |

**Ba quy tắc bắt buộc:**
1. **Mọi chữ trên ảnh phải có scrim.** Không có ngoại lệ. Ảnh của khách gửi về sẽ có độ sáng không lường trước được.
2. **Chữ trên scrim tối luôn là `#FFFFFF`** - với opacity scrim ≥.52 trên ảnh bất kỳ, contrast tối thiểu đạt ~4,6:1.
3. **Ảnh tuyết và trời trắng dùng `.ov-plate`**, không dùng scrim. Đây là ràng buộc riêng của Edmonton - bạn sẽ có nhiều ảnh mùa đông.

---

# 3. TYPOGRAPHY - QUYẾT ĐỊNH & LÝ DO

## 3.1. Cặp font đã chọn (v1.3)

| Vai trò | Font | Nguồn | Subsets đã kiểm tra |
|---|---|---|---|
| **Display / Heading** | **Newsreader** (variable, `opsz` 6–72 · `wght` 200–800 · có italic thật) | Production Type, Google Fonts, SIL OFL | `latin`, `latin-ext`, **`vietnamese`** ✅ |
| **Body / UI** | **Plus Jakarta Sans** (variable) | Google Fonts, SIL OFL | `latin`, `latin-ext`, `cyrillic-ext`, **`vietnamese`** ✅ |
| **Wordmark** | **Bricolage Grotesque**, subset qua `?text=` — **chỉ dùng cho tên brand, không dùng ở đâu khác** | Google Fonts, SIL OFL | `latin`, `latin-ext`, **`vietnamese`** ✅ |
| **Hán tự (ZH)** | **Noto Serif SC** (heading) / **Noto Sans SC** (body) | Google Fonts | `chinese-simplified` |
| **Số liệu chức năng** | Plus Jakarta Sans + `font-variant-numeric: tabular-nums` | | |

## 3.2. Vì sao Newsreader cho heading

Brief đổi từ "premium-consumer venue" sang **"hội đoàn cộng đồng"**. Hai thứ cần đạt cùng lúc là **sang trọng** và **đáng tin cậy** — và đó là hai thứ khác nhau, thường phải đánh đổi.

| Lý do | Chi tiết |
|---|---|
| **Serif = độ tin cậy đã được thiết lập** | Grotesque nói "chúng tôi mới và hiện đại". Serif nói "chúng tôi đã ở đây và sẽ còn ở đây". Với một society xin grant, làm việc với chính quyền thành phố và vận động phụ huynh lớn tuổi, vế thứ hai mới là vế cần. |
| **Không phải Playfair Display** | Playfair là serif mặc định của mọi template. Newsreader do Production Type vẽ — foundry chuyên làm chữ riêng cho ngành **luxury và media**. Cùng cảm giác editorial, khác nhân dạng. |
| **Có Vietnamese subset — đã xác minh trực tiếp** | Đã đọc `coverage.vietnamese` từ metadata Google Fonts: `258-259, 272-273, 296-297, 360-361, 416-417, 431-432, 768-769, 771-772, 776-777, 803, 7840-7929, 8363`. Đủ toàn bộ `Ă Đ Ĩ Ũ Ơ Ư` + khối `Ạ–ỹ` + `₫`. **Đây là ràng buộc sống còn của dự án này**, không phải chi tiết kỹ thuật phụ. |
| **Trục `opsz` 6–72** | Cùng một file: ở 76px nét mảnh và thanh (sang), ở 18px nét dày lại và mở ra (đọc được). Font tĩnh không làm được. |
| **Có italic **vẽ thật**, không phải nghiêng máy** | Đây là thứ Bricolage **không** có. `.accent` trong hero trước đây phải giả lập tương phản bằng `'wdth' 76`. Giờ dùng được thiết bị editorial thật. |

> **Cái mất khi đổi:** Newsreader không có trục `wdth`. Mọi `font-variation-settings:'wdth' …` trên font display đã bị gỡ. Chỉ `.logo` còn giữ `wdth` vì wordmark vẫn là Bricolage.

## 3.3. Vì sao **giữ** Plus Jakarta Sans cho body

Không đổi. Lý do là chủ động, không phải lười:

| Lý do | Chi tiết |
|---|---|
| **Đã xác minh Vietnamese** | `latin`, `latin-ext`, `cyrillic-ext`, `vietnamese`. Đổi body font = phải xác minh lại từ đầu, rủi ro không đáng. |
| **Ứng viên hiển nhiên đã bị loại bằng dữ liệu** | Instrument Sans là cặp đôi kinh điển của Newsreader trong giới thiết kế. Đã kiểm tra metadata: **không có subset `vietnamese`**. Loại. |
| **Serif + geometric-humanist là cặp đúng** | Newsreader lo phần "sang". Plus Jakarta Sans có x-height cao, counter mở → lo phần "đọc được ở 17px trên mobile". Mỗi font một việc. |
| **Nhẹ hơn** | Bỏ Bricolage khỏi body/heading → chỉ còn tải nó dưới dạng subset wordmark ~3 KB thay vì file variable đầy đủ. |

## 3.4. Font stack

```css
--f-display: 'Newsreader', 'Noto Serif SC', 'Songti SC', Georgia, serif;
--f-body:    'Plus Jakarta Sans', 'Noto Sans SC', 'PingFang SC',
             'Microsoft YaHei', system-ui, -apple-system, sans-serif;
--f-brand:   'Bricolage Grotesque', 'Noto Sans SC', 'PingFang SC', system-ui, sans-serif;
--f-mono:    ui-monospace, 'SF Mono', 'Cascadia Mono', Menlo, monospace;
```

**Quy tắc tải font:**
1. Chỉ tải subset `latin` + `latin-ext` + `vietnamese` mặc định.
2. **Không** tải Noto SC ở locale EN/FR/VI — file Hán tự nặng 2–8 MB. Chỉ nạp khi `lang="zh"`.
3. `font-display: swap` cho tất cả.
4. Preload **chỉ** Newsreader 400 và Plus Jakarta Sans 400.
5. **Bricolage Grotesque bắt buộc tải qua `?text=`.** Wordmark chỉ dùng ~20 glyph; tải cả file variable cho một dòng chữ là lãng phí. Chuỗi `text=` phải chứa **cả chữ hoa lẫn chữ thường**, vì `.logo` có `text-transform: uppercase` và trình duyệt cần glyph hoa thật.

## 3.4b. Quy tắc chữ số — serif hay sans?

Đây là quy tắc mới ở v1.3 và nó phục vụ trực tiếp yêu cầu "tin tưởng".

| Loại số | Font | Vì sao |
|---|---|---|
| **Số biên tập** — thống kê trong trust bar, `.fact b`, giá niêm yết trên card, bảng so sánh | **display (serif)** | Đây là *copy*, không phải phép tính. Serif làm nó trông có trọng lượng. |
| **Số chức năng** — mọi thứ trong calculator: `.gval`, dòng tổng, tiền cọc | **body (sans) + `tabular-nums`** | Con số mà người dùng sắp dựa vào để ra quyết định tài chính phải trông như **số học**, không như poster. Sans + tabular = các cột số thẳng hàng khi giá trị đổi, và không ai nghi ngờ nó. |

**Ngoại lệ đã ghi:** `.rail::before` (số thứ tự 01, 02, 03) dùng serif — nó là đồ trang trí, không phải dữ liệu.

## 3.5. Type scale

Thang tỷ lệ 1,25 (major third) ở mobile, giãn lên 1,333 ở desktop qua `clamp()`.

| Token | Font | Size (clamp) | Weight | Line-height | Tracking | Dùng ở đâu |
|---|---|---|---|---|---|---|
| `--t-display` | display | `clamp(2.75rem, 6vw, 5rem)` | **400** | **1.08** | −0.016em | H1 hero |
| `--t-h1` | display | `clamp(2.25rem, 4.2vw, 3.5rem)` | **400** | **1.12** | −0.015em | H1 trang trong |
| `--t-h2` | display | `clamp(1.75rem, 3vw, 2.5rem)` | 500 | **1.16** | −0.012em | Tiêu đề section |
| `--t-h3` | display | `clamp(1.375rem, 2vw, 1.75rem)` | 600 | **1.32** | −0.004em | Tiêu đề card, tiêu đề phụ |
| `--t-h4` | body | `1.125rem` | 700 | 1.35 | 0 | Nhãn nhóm, tiêu đề accordion |
| `--t-lead` | body | `clamp(1.125rem, 1.5vw, 1.3125rem)` | 400 | 1.6 | 0 | Đoạn mở đầu dưới H1 |
| `--t-body` | body | `1.0625rem` (17px) | 400 | 1.65 | 0 | **Nội dung mặc định** |
| `--t-body-sm` | body | `0.9375rem` (15px) | 400 | 1.6 | 0 | Chú thích ảnh, meta |
| `--t-label` | body | `0.8125rem` (13px) | 600 | 1.4 | 0.08em, uppercase | Nhãn, eyebrow, badge |
| `--t-data` | body | `1.0625rem` | 600 | 1.3 | 0, `tabular-nums` | Số trong bảng, giá |
| `--t-data-lg` | display | `clamp(2rem, 3.5vw, 3rem)` | 500 | **1.06** | −0.02em, `tabular-nums` | Số liệu **biên tập** lớn (sức chứa, khoảng cách). Số **calculator** dùng body — xem §3.4b |

**Quy tắc cân nặng ngược chiều kích thước.** Serif ngược với grotesque: cỡ càng lớn, weight càng nhẹ. 400 ở 76px đọc là *tinh tế*; 400 ở 20px đọc là *yếu*. Vì vậy display/h1 = 400, h2 = 500, h3 = 600.

**Mọi dòng display có `line-height` ≥ 1.08.** Đây không phải thẩm mỹ. Tiếng Việt xếp chồng hai dấu (`ế` `ữ` `ộ` `ằ`), và dấu của serif nằm cao hơn dấu của grotesque. Giá trị 1.03 của v1.2 sẽ **cắt mất dấu** ở tiêu đề hero. Đã sửa thành 1.08.

**Body = 17px, không phải 16px.** Lý do: persona P1 có bố mẹ đọc cùng, và toàn bộ nội dung quan trọng nhất của bạn (chính sách, giá, thời tiết) là văn bản dài.

## 3.6. Ba quy tắc typography bắt buộc cho đa ngôn ngữ

| Quy tắc | Vì sao |
|---|---|
| **Không set `width` cố định cho nút, badge, tab** | Dùng `min-width` + `padding`. Chuỗi FR dài hơn EN 15-20%; ZH ngắn hơn 40%. Nút cố định sẽ tràn ở FR và trống hoác ở ZH. |
| **Không set `height` cố định cho card có chữ** | Dùng `min-height` + `align-items: start`. Tiêu đề 1 dòng ở ZH có thể thành 3 dòng ở FR. |
| **Heading dùng `text-wrap: balance`** | Tránh mồ côi một chữ ở dòng cuối - vấn đề này nặng nhất ở tiếng Pháp vì từ dài. |

**Điều chỉnh riêng cho ZH:** Hán tự không có ascender/descender như Latin → cần `line-height` nhỏ hơn và tracking rộng hơn.
```css
:lang(zh) { --t-body-lh: 1.8; letter-spacing: 0.02em; }
:lang(zh) h1, :lang(zh) h2 { letter-spacing: 0.04em; font-weight: 600; }
```

---

# 4. SPACING, LAYOUT & HÌNH DẠNG

## 4.1. Spacing scale (cơ sở 4px)

| Token | px | Dùng ở đâu |
|---|---|---|
| `--s-1` | 4 | Khoảng giữa icon và chữ |
| `--s-2` | 8 | Padding trong badge |
| `--s-3` | 12 | Khoảng giữa các dòng trong list |
| `--s-4` | 16 | Padding nút, gap grid nhỏ |
| `--s-5` | 24 | Padding card |
| `--s-6` | 32 | Gap giữa các card |
| `--s-7` | 48 | Khoảng giữa các khối trong section |
| `--s-8` | 64 | Padding dọc section (mobile) |
| `--s-9` | 96 | Padding dọc section (desktop) |
| `--s-10` | 128 | Khoảng giữa các chương lớn |

**Nhịp dọc section:** `padding-block: clamp(var(--s-8), 8vw, var(--s-9))`.

## 4.2. Layout

| Token | Giá trị | Ghi chú |
|---|---|---|
| `--w-prose` | `68ch` | Chiều rộng tối đa cho văn bản dài. **Ràng buộc quan trọng** - trang Policies rất dài. |
| `--w-content` | `1120px` | Container mặc định |
| `--w-wide` | `1400px` | Gallery, bảng số liệu rộng |
| `--w-full` | `100%` | Hero, bản đồ |
| `--gutter` | `clamp(1.25rem, 5vw, 3rem)` | Lề ngang |

**Breakpoints:** `sm 480` · `md 768` · `lg 1024` · `xl 1280` · `2xl 1536`

**Grid:** 12 cột ở ≥lg, 6 cột ở md, 1 cột ở sm. Gap `--s-6`.

## 4.3. Aspect ratio scale - **token, không phải giá trị tùy hứng**

Mọi khung ảnh **phải** dùng một trong các tỷ lệ này và khóa bằng `aspect-ratio`. Đây là biện pháp chống CLS chính của site.

| Token | Tỷ lệ | Dùng ở đâu |
|---|---|---|
| `--ar-hero` | `16 / 9` (desktop) · `4 / 5` (mobile) | Hero |
| `--ar-wide` | `3 / 2` | Ảnh trong nội dung, card dịch vụ |
| `--ar-square` | `1 / 1` | Gallery grid, avatar vendor |
| `--ar-portrait` | `4 / 5` | Ảnh dọc trong masonry |
| `--ar-tall` | `2 / 3` | Ảnh chân dung, ảnh cô dâu |
| `--ar-pano` | `21 / 9` | Ảnh drone toàn cảnh, dải chuyển section |

## 4.4. Radius

| Token | px | Dùng ở đâu |
|---|---|---|
| `--r-sm` | 4 | Badge, tag, ô input nhỏ |
| `--r-md` | 8 | Input, nút |
| `--r-lg` | 12 | Card |
| `--r-xl` | 20 | Card lớn, panel modal |
| `--r-image` | 12 | **Ảnh trong card** |
| `--r-hero` | 0 | **Hero không bo góc** - ảnh full-bleed |
| `--r-full` | 9999 | Pill, avatar |

> **Quy tắc chống "AI slop":** hero, section full-width, và bảng dữ liệu **không bo góc**. Chỉ bo những gì thực sự là một "thẻ" tách khỏi nền. Bo góc mọi thứ là dấu hiệu rõ nhất của thiết kế máy tạo.

## 4.5. Shadow - mềm và thấp

| Token | Giá trị | Dùng ở đâu |
|---|---|---|
| `--sh-xs` | `0 1px 2px rgba(20,32,43,.06)` | Input |
| `--sh-sm` | `0 2px 8px rgba(20,32,43,.06), 0 1px 2px rgba(20,32,43,.04)` | Card ở trạng thái nghỉ |
| `--sh-md` | `0 8px 24px rgba(20,32,43,.09), 0 2px 6px rgba(20,32,43,.05)` | Card hover, dropdown |
| `--sh-lg` | `0 20px 48px rgba(20,32,43,.13)` | Modal, lightbox |
| `--sh-sticky` | `0 -4px 16px rgba(20,32,43,.10)` | Thanh dính mobile (bóng hướng lên) |

> Bóng đổ dùng `rgba` của `--ink` (xanh đậm), **không dùng đen thuần**. Bóng đen trên nền warm neutral trông xám bẩn.

## 4.6. Motion

| Token | Giá trị | Dùng ở đâu |
|---|---|---|
| `--d-fast` | `140ms` | Hover màu, focus ring |
| `--d-base` | `240ms` | Card lift, accordion |
| `--d-slow` | `420ms` | Modal, lightbox, chuyển ảnh |
| `--e-out` | `cubic-bezier(.22,.61,.36,1)` | Mặc định |
| `--e-in-out` | `cubic-bezier(.66,0,.34,1)` | Modal |

**Ba quy tắc motion:**
1. **Không animation khi scroll cho nội dung văn bản.** Fade-in-on-scroll trên mọi đoạn văn là dấu hiệu AI slop, và làm nội dung chậm đọc.
2. Chỉ animate `transform` và `opacity`. Không animate `width`, `height`, `top`.
3. Bắt buộc tôn trọng `prefers-reduced-motion: reduce` → tắt toàn bộ transition ngoài focus ring.

---

# 5. COMPONENT LIBRARY

Ký hiệu: **P1** = cần cho MVP · **P2** = giai đoạn 2 · **P3** = sau

## 5.1. Nền tảng

| Component | Ưu tiên | Biến thể | Ghi chú quan trọng |
|---|---|---|---|
| **Button** | P1 | `primary` (sky-600, chữ trắng) · `secondary` (viền ink, nền trong) · `ghost` · `danger` | `min-width: 11ch`, **không** `width` cố định. Kích thước chạm ≥44×44px. Có `:focus-visible` ring 3px sky-400 offset 2px. |
| **Link** | P1 | inline (sky-600, gạch chân `text-underline-offset: .18em`) · nav · quiet | Gạch chân **luôn hiển thị** cho link inline trong văn bản - không chỉ dựa vào màu (WCAG 1.4.1) |
| **Input / Textarea / Select** | P1 | default · error · disabled | Label luôn hiển thị phía trên, **không dùng placeholder làm label**. Lỗi có icon + chữ, không chỉ màu đỏ. |
| **Checkbox / Radio** | P1 | | Vùng chạm 44px dù ô vẽ nhỏ hơn |
| **Badge / Tag** | P1 | `neutral` · `line-a/b/c/d` · `state-available/holding/booked/closed` · `season-peak` | Có chữ, không chỉ màu |
| **Eyebrow** | P1 | | `--t-label`, uppercase, `--stone-600`. Đặt trên mọi H2 section. |

## 5.2. Layout & Điều hướng

| Component | Ưu tiên | Ghi chú |
|---|---|---|
| **Header** | P1 | Logo · Nav (Weddings / Glamping / Photoshoots / Corporate / Venue / Pricing / Vendors) · Language switcher (EN FR 中文 VI) · CTA "Book a tour". Trên mobile: logo + phone icon + hamburger. |
| **Mobile sticky bar** | P1 | 3 nút chia đều: `Message` · `Call` · `See availability`. `--sh-sticky`. **Component cấp 1, không phải bổ sung sau** - đây là nơi chuyển đổi cao nhất. |
| **Footer** | P1 | 4 cột trên desktop: Contact + map link · Services · Info (Policies, FAQ, Vendors, Journal) · Newsletter + language. Nền `--sky-800`, chữ trắng. |
| **Breadcrumb** | P1 | Mọi trang trừ trang chủ. Có `BreadcrumbList` schema. |
| **Language switcher** | P1 | Hiển thị tên ngôn ngữ bằng chính ngôn ngữ đó: `English · Français · 中文 · Tiếng Việt`. Không dùng cờ (cờ = quốc gia, không = ngôn ngữ). |
| **Section** | P1 | Biến thể nền: `default` (stone-50) · `alt` (stone-100) · `sky` (sky-100) · `dark` (sky-800) · `image` | Luân phiên nền để phân tách section, **không dùng đường kẻ ngang**. |

## 5.3. Nội dung & Ảnh

| Component | Ưu tiên | Ghi chú |
|---|---|---|
| **Hero** | P1 | Biến thể: `video` · `image` · `slideshow`. Bắt buộc có overlay (4.2). Video ≤3 MB, có poster, không autoplay trên mobile. |
| **Trust bar** | P1 | Dải mảnh ngay dưới hero. 4 điểm: *22 min from downtown · Rain-proof glasshouse · One event per day · Bring any caterer*. |
| **Service card** | P1 | Ảnh (`--ar-wide`) + accent bar theo dòng + tên + 1 dòng + **"from $X"**. Hiển thị giá khởi điểm ngay tại card. |
| **Stat block** | P1 | Số lớn (`--t-data-lg`) + nhãn nhỏ. Dùng cho *250 guests · 6,000 sq ft · 100 stalls · 22 min*. Số liệu tạo tin cậy nhanh hơn tính từ. |
| **Data table** | P1 | Zebra bằng `--stone-100`, không viền dọc, header sticky, `tabular-nums`. Trên mobile: chuyển thành cặp label-value xếp dọc, **không scroll ngang**. |
| **Include / Exclude table** | P1 | 2 cột đối chiếu, icon ✓ / ✕. Đây là component chống tranh chấp - cần rõ ràng tuyệt đối. |
| **Pricing table** | P1 | Ma trận mùa × ngày. Ô peak có nền `--ember-100`. Ghi rõ "+GST". |
| **Accordion** | P1 | Có anchor id để gửi link từng mục. Icon +/− (không chỉ mũi tên). Mở được nhiều mục cùng lúc. |
| **Gallery grid + Lightbox** | P1 | Masonry, lazy load. Lightbox: điều hướng bàn phím, focus trap, `Esc` đóng, ghi công vendor dưới mỗi ảnh. |
| **Image with credit** | P1 | Caption ghi tên nhiếp ảnh gia + đơn vị trang trí, có link. Vừa đúng đạo đức, vừa tạo internal link, vừa khiến vendor chia sẻ. |
| **Timeline** | P1 | Lịch trình một ngày mẫu. Dọc trên mobile, ngang trên desktop. |
| **Process steps** | P1 | 4 bước "How it works". Số lớn + tiêu đề + 1 dòng. |
| **CTA block** | P1 | `full` (section riêng) · `compact` (trong nội dung) · `end` (cuối trang). Mỗi trang **một** CTA chính. |
| **Comparison table** | P2 | So sánh với nhà hàng tiệc cưới / venue ngoài thành phố. Component bán hàng mạnh. |
| **Case study card** | P2 | Ảnh bìa + tên + số khách + mùa + outdoor/glasshouse |
| **Vendor card** | P2 | Logo + tên + loại + khoảng giá + tier badge |
| **Testimonial card** | P2 | Nội dung + tên + loại sự kiện + tháng/năm + nguồn |
| **Weather comparison slider** | P2 | Thanh trượt so sánh cùng một góc: nắng ngoài trời ↔ mưa trong nhà kính. **Component USP mạnh nhất của site.** |

## 5.4. Tương tác & Booking

| Component | Ưu tiên | Ghi chú |
|---|---|---|
| **Availability calendar** | P1 (chỉ đọc) / P2 (tương tác) | 4 trạng thái, mỗi trạng thái có màu **+ nhãn chữ + pattern**. Lọc theo dòng dịch vụ. Ngày có dòng A → khóa cả 3 dòng còn lại. |
| **Estimate calculator** | P1 | Multi-step, hiện tổng cập nhật trực tiếp ở mọi bước. Lưu trạng thái vào URL query string → khách share được cho bố mẹ/cấp trên xem. |
| **Guest count slider** | P1 | Có cảnh báo khi vượt sức chứa nhà kính: *"Above 160 guests, the rain plan is standing-room only."* |
| **Add-on picker** | P1 | Grid tick chọn, giá hiện ngay, đồng bộ với calculator |
| **Booking flow (4 bước)** | P2 | Progress bar. Giá luôn hiển thị, không giấu tới bước cuối. |
| **Interactive site map** | P2 | SVG hotspot. **Mỗi hotspot phải focus được bằng `Tab`, có nhãn text, và có bảng text tương đương** cho screen reader. |
| **Form (contact / tour / quote)** | P1 | ≤8 trường. Label trên, không placeholder-as-label. Validation inline. |
| **Toast / Alert** | P1 | 4 loại: info, success, warning, error. Có icon + chữ. |
| **Empty state** | P1 | Cho gallery đã lọc không có kết quả, calendar hết ngày trống. Có gợi ý hành động tiếp theo. |
| **Modal / Drawer** | P2 | Focus trap, `Esc` đóng, scroll lock, trả focus về trigger |

---

# 6. ACCESSIBILITY - MỤC TIÊU WCAG 2.2 AA

| # | Yêu cầu | Cách đạt trong hệ này |
|---|---|---|
| 1 | Contrast chữ thường ≥4,5:1 | Toàn bộ cặp màu ở mục 2.3 đã được tính và ghi rõ tỷ lệ. `--stone-500` (4,55:1) là màu nhạt nhất được phép cho chữ. |
| 2 | Contrast chữ lớn ≥3:1 | Đạt |
| 3 | Contrast component/viền ≥3:1 | `--stone-300` trên `--stone-50` cho viền input |
| 4 | **Chữ trên ảnh** | Hệ thống overlay bắt buộc (2.4). Không có ngoại lệ. |
| 5 | Không chỉ dùng màu để truyền tin | 4 trạng thái calendar có nhãn chữ + pattern. Lỗi form có icon + chữ. Link inline có gạch chân. |
| 6 | Focus visible | Ring 3px `--sky-400`, offset 2px, trên **mọi** element tương tác. Không `outline: none` ở bất cứ đâu. |
| 7 | Kích thước target ≥24×24 (AA) - hệ này dùng ≥44×44 | Nút, checkbox, thumbnail gallery, ô ngày calendar |
| 8 | Điều hướng bàn phím | Lightbox, accordion, calendar, site map hotspot, modal - tất cả phải Tab được và có focus trap khi cần |
| 9 | Ảnh có `alt` mô tả thật | Ảnh trang trí thuần: `alt=""`. Không nhồi từ khóa vào alt. |
| 10 | Video | Có phụ đề nếu có lời nói. Không nội dung nhấp nháy. Có nút tắt/tạm dừng. |
| 11 | `prefers-reduced-motion` | Tắt toàn bộ transition ngoài focus ring |
| 12 | Zoom 200% không mất nội dung | Dùng `rem` và `clamp()`, không `px` cố định cho layout |
| 13 | Nội dung dài có landmark | `<header> <nav> <main> <aside> <footer>` + skip link |
| 14 | Sơ đồ tương tác | Bảng text tương đương bắt buộc |
| 15 | Form có label liên kết | `<label for>` thật, không `aria-label` thay thế |

---

# 7. PERFORMANCE BUDGET

Site này sống bằng ảnh - nếu không đặt ngân sách, nó sẽ nặng dần tới mức mất khách.

| Chỉ số | Mục tiêu |
|---|---|
| LCP (mobile, 4G) | < 2,5 s |
| INP | < 200 ms |
| CLS | < 0,1 |
| Tổng dung lượng trang chủ, lần tải đầu | < 1,5 MB |
| Video hero | < 3 MB, có poster, không autoplay mobile |
| Mỗi ảnh gallery đã tối ưu | < 200 KB |
| Số font file tải ở viewport đầu | 2 (Fraunces 500, PJS 400) |
| Lighthouse Performance & Accessibility (mobile) | ≥ 90 |

**Cách đạt:**
- AVIF + WebP, `next/image` với `sizes` chính xác
- `aspect-ratio` khóa trên **mọi** khung ảnh (dùng `--ar-*`)
- `placeholder="blur"` từ blur data lưu trong DB
- Gallery lazy load
- Font: `display: swap`, chỉ subset cần thiết, **không nạp Noto SC ngoài locale zh**
- **Bản đồ Google Maps và virtual tour 360 chỉ nhúng khi người dùng click** - iframe Maps rất nặng, đừng nhúng ngay từ đầu

---

# 8. AI SLOP CHECKLIST - những thứ tuyệt đối không làm

Đây là danh sách kiểm tra trước khi ship bất kỳ trang nào.

| ❌ Không làm | Vì sao |
|---|---|
| Gradient tím→xanh, hoặc gradient trên mọi thứ | Dấu hiệu số 1 của thiết kế máy tạo |
| Glassmorphism / `backdrop-filter` không có lý do | Thời thượng 2021, giờ đọc ra "generic" |
| Bo góc trên hero, section full-width, bảng dữ liệu | Chỉ bo cái gì thực sự là "thẻ" |
| Fade-in-on-scroll trên mọi đoạn văn | Làm chậm việc đọc, không thêm giá trị |
| Hero chữ căn giữa trên nền gradient | Mẫu template phổ biến nhất |
| Ảnh stock nước ngoài | Khách địa phương nhận ra ngay. **Site này chỉ dùng ảnh thật của khu.** |
| Icon set generic (đám mây, tia sáng, dấu tick trong vòng tròn xanh) | Nếu cần icon, dùng icon có nghĩa thật (lều, nhà kính, xe, vệ sinh) |
| Chữ xám nhạt `#999` cho nội dung | Fail contrast và làm khó bố mẹ lớn tuổi đọc |
| Nút có `width` cố định | Sẽ tràn ở tiếng Pháp |
| 6 màu accent dùng lung tung | Hệ này có **1** màu thương hiệu + **1** accent ấm + 4 accent dòng dịch vụ dùng rất hẹp |
| Copy kiểu "unforgettable moments", "your dream day" | Brand này bán **số liệu và sự thật**: 22 phút, 6.000 sq ft, 10:08 PM, tháng 6 mưa nhiều nhất |
| Ba cột "Feature / Feature / Feature" với icon vô nghĩa | Thay bằng stat block có số thật |

---

# 9. BẢN ĐỒ TOKEN → CSS

```css
:root {
  /* ── SKY ─────────────────────────────── */
  --sky-50:#F2FBFF; --sky-100:#DFF7FF; --sky-200:#BFEDFF; --sky-300:#7FCDFF;
  --sky-400:#3FAEE8; --sky-500:#1B8FCC; --sky-600:#0B6E99; --sky-700:#085572;
  --sky-800:#073F55; --sky-900:#0A2E3D;

  /* ── STONE (warm neutral) ─────────────── */
  --stone-50:#FBF9F6; --stone-100:#F4F1EC; --stone-200:#E7E2D9; --stone-300:#D2CBBE;
  --stone-400:#A8A093; --stone-500:#7D7568; --stone-600:#5C5549; --stone-700:#423C33;
  --stone-800:#2A251F; --stone-900:#171410;

  /* ── INK / EMBER ──────────────────────── */
  --ink:#14202B; --ink-soft:#3C4A57;
  --ember-100:#F7E4D2; --ember-300:#E8A76B; --ember-600:#A15A2E; --ember-700:#80441F;

  /* ── SEMANTIC ─────────────────────────── */
  --available:#1E7A54; --available-bg:#E3F3EB;
  --holding:#A15A2E;   --holding-bg:#F7E4D2;
  --booked:#7D7568;    --booked-bg:#E7E2D9;
  --closed:#A8A093;
  --error:#B0261C;     --error-bg:#FBEAE8;
  --success:#1E7A54;

  /* ── SERVICE LINES ────────────────────── */
  --line-a:#7FCDFF; --line-b:#1E7A54; --line-c:#E8A76B; --line-d:#085572;

  /* ── ROLES ────────────────────────────── */
  --bg:var(--stone-50); --bg-alt:var(--stone-100); --bg-sky:var(--sky-100);
  --bg-dark:var(--sky-800);
  --fg:var(--ink); --fg-muted:var(--stone-600); --fg-subtle:var(--stone-500);
  --fg-on-dark:#FFFFFF;
  --border:var(--stone-200); --border-strong:var(--stone-300);
  --action:var(--sky-600); --action-hover:var(--sky-700);

  /* ── TYPE ─────────────────────────────── */
  --font-display:'Fraunces','Noto Serif SC','Songti SC',Georgia,serif;
  --font-body:'Plus Jakarta Sans','Noto Sans SC','PingFang SC','Microsoft YaHei',
              system-ui,-apple-system,sans-serif;

  --t-display:clamp(2.75rem,6vw,5rem);
  --t-h1:clamp(2.25rem,4.2vw,3.5rem);
  --t-h2:clamp(1.75rem,3vw,2.5rem);
  --t-h3:clamp(1.375rem,2vw,1.75rem);
  --t-h4:1.125rem;
  --t-lead:clamp(1.125rem,1.5vw,1.3125rem);
  --t-body:1.0625rem;
  --t-body-sm:0.9375rem;
  --t-label:0.8125rem;
  --t-data-lg:clamp(2rem,3.5vw,3rem);

  /* ── SPACE ────────────────────────────── */
  --s-1:.25rem; --s-2:.5rem;  --s-3:.75rem; --s-4:1rem;  --s-5:1.5rem;
  --s-6:2rem;   --s-7:3rem;   --s-8:4rem;   --s-9:6rem;  --s-10:8rem;

  /* ── LAYOUT ───────────────────────────── */
  --w-prose:68ch; --w-content:1120px; --w-wide:1400px;
  --gutter:clamp(1.25rem,5vw,3rem);

  /* ── RADIUS ───────────────────────────── */
  --r-sm:4px; --r-md:8px; --r-lg:12px; --r-xl:20px;
  --r-image:12px; --r-hero:0; --r-full:9999px;

  /* ── SHADOW ───────────────────────────── */
  --sh-xs:0 1px 2px rgba(20,32,43,.06);
  --sh-sm:0 2px 8px rgba(20,32,43,.06),0 1px 2px rgba(20,32,43,.04);
  --sh-md:0 8px 24px rgba(20,32,43,.09),0 2px 6px rgba(20,32,43,.05);
  --sh-lg:0 20px 48px rgba(20,32,43,.13);
  --sh-sticky:0 -4px 16px rgba(20,32,43,.10);

  /* ── MOTION ───────────────────────────── */
  --d-fast:140ms; --d-base:240ms; --d-slow:420ms;
  --e-out:cubic-bezier(.22,.61,.36,1);
  --e-in-out:cubic-bezier(.66,0,.34,1);

  /* ── ASPECT ───────────────────────────── */
  --ar-hero:16/9; --ar-wide:3/2; --ar-square:1/1;
  --ar-portrait:4/5; --ar-tall:2/3; --ar-pano:21/9;
}

@media (max-width:768px){ :root{ --ar-hero:4/5; } }

@media (prefers-reduced-motion:reduce){
  *,*::before,*::after{ animation-duration:.01ms!important; transition-duration:.01ms!important; }
}
```

## 9.1. Map sang Tailwind

```js
// tailwind.config.js - extract
theme: {
  extend: {
    colors: {
      sky:   { 50:'#F2FBFF',100:'#DFF7FF',200:'#BFEDFF',300:'#7FCDFF',400:'#3FAEE8',
               500:'#1B8FCC',600:'#0B6E99',700:'#085572',800:'#073F55',900:'#0A2E3D' },
      stone: { 50:'#FBF9F6',100:'#F4F1EC',200:'#E7E2D9',300:'#D2CBBE',400:'#A8A093',
               500:'#7D7568',600:'#5C5549',700:'#423C33',800:'#2A251F',900:'#171410' },
      ink:   { DEFAULT:'#14202B', soft:'#3C4A57' },
      ember: { 100:'#F7E4D2',300:'#E8A76B',600:'#A15A2E',700:'#80441F' },
    },
    fontFamily: {
      display:['Fraunces','Noto Serif SC','Songti SC','Georgia','serif'],
      body:['Plus Jakarta Sans','Noto Sans SC','PingFang SC','system-ui','sans-serif'],
    },
    maxWidth: { prose:'68ch', content:'1120px', wide:'1400px' },
    aspectRatio: { wide:'3/2', portrait:'4/5', tall:'2/3', pano:'21/9' },
  }
}
```

---

# 10. VIỆC CÒN LẠI TRƯỚC KHI KHÓA DESIGN SYSTEM v1.0

☐ Vẽ logo/wordmark thật (hiện chỉ có quy tắc kiểu chữ)
☐ Kiểm tra Fraunces và Plus Jakarta Sans render **dấu tiếng Việt** thật: `ễ ộ ườ ẫ ỹ` ở cả weight 400 và 500
☐ Kiểm tra chuỗi FR dài nhất trong UI (`Réserver une visite du site`) không tràn nút
☐ Kiểm tra layout ở `lang="zh"` với line-height 1.8
☐ Chụp ảnh thật rồi test hệ overlay trên **ảnh tuyết** (trường hợp khó nhất)
☐ Chốt icon set - đề xuất Lucide, nhưng **thay các icon generic bằng icon vẽ riêng** cho: nhà kính, lều, fire pit, nhà vệ sinh
☐ Dựng trang `design-preview.html` để xem toàn bộ token và component cùng lúc
☐ Chạy Lighthouse trên landing page → xác nhận ≥90 Performance & Accessibility
