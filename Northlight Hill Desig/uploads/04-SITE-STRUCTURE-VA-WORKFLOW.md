# SITE STRUCTURE & USER WORKFLOW
## Northlight Hill - northlighthill.ca

**Phiên bản:** 1.0 · **Ngày:** 05/08/2026
**Đầu vào:** `02-KE-HOACH-KINH-DOANH-BAN-TAM-THOI.md` · `03-DESIGN-SYSTEM.md`
**Ngôn ngữ:** EN (mặc định) · FR · ZH · VI

---

# PHẦN 1. NGUYÊN TẮC KIẾN TRÚC

## 1.1. Bốn nguyên tắc quyết định mọi thứ trong tài liệu này

| # | Nguyên tắc | Hệ quả cụ thể |
|---|---|---|
| 1 | **Một CTA chính mỗi trang** | Mỗi trang có đúng một hành động mình muốn khách làm. CTA phụ được phép nhưng phải nhỏ hơn rõ rệt về thị giác. Trang có 3 CTA ngang nhau = khách không làm gì cả. |
| 2 | **Giá hiển thị, không ẩn** | Giá khởi điểm xuất hiện ngay trên card dịch vụ ở trang chủ. Ẩn giá làm tăng inquiry rác và tốn thời gian trả lời. Với sản phẩm $6.000-12.000, minh bạch là lợi thế. |
| 3 | **Trả lời nỗi sợ trước khi bán ước mơ** | Thứ tự block trên trang dịch vụ: *cái này là gì → nó có bao gồm gì → nếu mưa thì sao → khách già đi lại thế nào → giá bao nhiêu → ảnh đẹp*. Không phải ngược lại. |
| 4 | **Mọi khẳng định phải có bằng chứng cùng chỗ** | Nói "rain-proof" thì phải có ảnh mưa ngay cạnh. Nói "22 phút" thì phải có bản đồ ngay cạnh. Khẳng định không bằng chứng làm giảm tin cậy chứ không tăng. |

## 1.2. Ba mức chuyển đổi cần đo

| Mức | Hành động | Vì sao đo |
|---|---|---|
| **Vi mô** | Xem ≥5 ảnh gallery · dùng calculator · mở virtual tour · xem bản đồ · lọc calendar | Cho biết khách có thực sự quan tâm hay chỉ bật vào rồi ra |
| **Trung gian** | Để lại email nhận báo giá PDF · tải Venue Info Pack · đăng ký thông báo lịch trống · newsletter | Đây là nơi bạn thu được liên hệ mà chưa cần khách quyết định |
| **Chính** | Đặt lịch tham quan · gửi yêu cầu đặt chỗ + cọc · yêu cầu báo giá doanh nghiệp · đăng ký vendor | Doanh thu |

---

# PHẦN 2. SITEMAP

```
/[locale]/
│
├── /                                     01 · Home
│
├── SERVICES ─────────────────────────────────────────────
├── /weddings                             02A · Weddings & Private Events
├── /glamping                             02B · Glamping & Camping
├── /photoshoots                          02C · Photoshoots
├── /corporate                            02D · Corporate & Wellness
├── /add-ons                              03  · Optional Add-ons
│
├── PROOF ────────────────────────────────────────────────
├── /gallery                              04  · Gallery
│   └── /gallery/[slug]                   04b · Real Event case study
├── /reviews                              10  · Reviews
│
├── THE PLACE ────────────────────────────────────────────
├── /venue                                05  · The Venue & Site Map
│   ├── /venue/glasshouse                 05a · The Glasshouse
│   ├── /venue/rain-plan                  05b · Rain Plan  ★ USP
│   └── /venue/tour                       05c · 360° Virtual Tour
├── /getting-here                         12  · Getting Here & Where to Stay
│
├── DECISION ─────────────────────────────────────────────
├── /pricing                              06  · Pricing & Estimate Calculator
│   └── /pricing/availability             06b · Availability Calendar
├── /policies                             07  · Policies & FAQ
├── /info-pack                            11  · Venue Info Pack (PDF)
│
├── PARTNERS ─────────────────────────────────────────────
├── /vendors                              08  · Preferred Vendors
│   └── /vendors/apply                    08b · Become a Vendor  (B2B)
│
├── CONTENT ──────────────────────────────────────────────
├── /journal                              09  · Journal / Blog
│   └── /journal/[slug]                   09b · Article
│
├── ACT ──────────────────────────────────────────────────
├── /book-a-tour                          13  · Book a Tour & Contact
├── /reserve                              14  · Reserve & Deposit  (4 steps)
│   └── /reserve/received                 14b · Confirmation
│
└── LEGAL ────────────────────────────────────────────────
    ├── /privacy
    ├── /terms
    └── /404

/admin  (noindex, auth required)
├── /admin/calendar        Quản lý lịch & booking
├── /admin/inbox           Hộp inquiry
├── /admin/pricing         Quản lý giá & pricing rules
├── /admin/gallery         Quản lý ảnh
├── /admin/vendors         Quản lý vendor
├── /admin/journal         Quản lý blog
└── /admin/settings        Blackout dates, cấu hình
```

## 2.1. URL đa ngôn ngữ

| Locale | Prefix | Slug ví dụ | hreflang |
|---|---|---|---|
| English (mặc định) | `/en/` | `/en/weddings` | `en-CA` |
| Français | `/fr/` | `/fr/mariages` | `fr-CA` |
| 中文 | `/zh/` | `/zh/hunli` | `zh-Hans` |
| Tiếng Việt | `/vi/` | `/vi/tiec-cuoi` | `vi` |

`x-default` → `/en/`. Slug được dịch (tốt cho SEO bản địa).

## 2.2. Phân tầng dịch - **không dịch đủ 4 ngôn ngữ cho mọi trang**

| Tầng | Trang | EN | FR | ZH | VI |
|---|---|:--:|:--:|:--:|:--:|
| **1 - Bắt buộc đủ 4** | Home · 4 trang dịch vụ · Venue · Rain Plan · Pricing · Policies · Getting Here · Book a Tour | ✅ | ✅ | ✅ | ✅ |
| **2 - EN + VI + ZH** | Gallery captions · Reviews · Add-ons · Info Pack | ✅ | ⚪ | ✅ | ✅ |
| **3 - Chỉ EN** | Journal · Case study chi tiết · Vendors · Vendor apply | ✅ | ⚪ | ⚪ | ⚪ |

> **Lý do phân tầng thế này:** Journal tồn tại để SEO thị trường Edmonton nói tiếng Anh - dịch nó ra 4 thứ tiếng tốn toàn bộ thời gian của bạn mà gần như không mang thêm khách. Ngược lại, VI và ZH được ưu tiên hơn FR ở tầng 2 vì Edmonton có cộng đồng người Việt và người Trung lớn hơn cộng đồng nói tiếng Pháp, và **đây chính là phân khúc mà mô hình open-caterer phục vụ tốt nhất** (xem kế hoạch kinh doanh 1.3).

---

# PHẦN 3. USER WORKFLOW - HÀNH TRÌNH TỪNG PERSONA

## 3.1. P1 - Cặp đôi cưới (dòng doanh thu chính)

### Sơ đồ hành trình

```
┌─ NGUỒN ─────────────────────────────────────────────────────────┐
│ Instagram planner · Google "outdoor wedding venue Edmonton"      │
│ · WeddingWire.ca · giới thiệu từ nhiếp ảnh gia                   │
└──────────────────────────┬──────────────────────────────────────┘
                           ▼
              ┌────────────────────────┐
              │  01 HOME               │  ← 5 giây đầu: đây là gì, ở đâu, khác gì
              │  hoặc 04 GALLERY       │
              └───────────┬────────────┘
                          ▼
              ┌────────────────────────┐
              │  02A WEDDINGS          │  Câu hỏi: "venue-only nghĩa là sao?"
              │                        │  → Bảng include/exclude
              └───────────┬────────────┘
                          ▼
              ┌────────────────────────┐
              │  05b RAIN PLAN     ★   │  Nỗi sợ #1: mưa
              │                        │  → ảnh so sánh + quy trình + điều khoản
              └───────────┬────────────┘
                          ▼
              ┌────────────────────────┐
              │  12 GETTING HERE       │  Nỗi sợ #2: khách mời đi xa, ông bà
              │                        │  → bản đồ + so sánh 22 phút vs 90 phút
              └───────────┬────────────┘
                          ▼
              ┌────────────────────────┐
              │  04 GALLERY / 04b      │  Cảm xúc: nhìn thấy nó thật
              │  REAL EVENT            │
              └───────────┬────────────┘
                          ▼
              ┌────────────────────────┐
              │  06 PRICING            │  Nỗi sợ #3: chi phí phát sinh
              │  + CALCULATOR          │  → dự toán minh bạch
              └───────────┬────────────┘
                          ▼
              ┌────────────────────────┐
              │  06b AVAILABILITY      │  "ngày của tôi còn trống không?"
              └───────────┬────────────┘
                          ▼
              ╔════════════════════════╗
              ║  13 BOOK A TOUR    ★★  ║  ← CHUYỂN ĐỔI CHÍNH
              ╚═══════════┬════════════╝
                          ▼
              ┌────────────────────────┐
              │  Email tự động:        │
              │  xác nhận + Info Pack  │
              │  + 3 câu hỏi chuẩn bị  │
              └───────────┬────────────┘
                          ▼
              ┌────────────────────────┐
              │  THAM QUAN THỰC TẾ     │  ~45 phút
              └───────────┬────────────┘
                          ▼
              ┌────────────────────────┐
              │  14 RESERVE            │  4 bước → cọc 25%
              └────────────────────────┘
```

### Điểm rơi (drop-off) và cách chống

| Rơi ở đâu | Vì sao | Cách chống trên web |
|---|---|---|
| Trang chủ → thoát | Không hiểu ngay đây là gì / ở đâu | H1 chứa **loại hình + Edmonton**; trust bar 4 điểm ngay dưới hero |
| 02A → thoát | Sốc vì "venue-only" nghĩa là phải tự làm nhiều | Block "How it works" 4 bước + bảng include/exclude rõ ràng + link tới directory vendor ngay tại đó |
| 06 Pricing → thoát | Giá cao hơn kỳ vọng | Calculator hiện bảng chi tiết, không chỉ tổng; kèm bảng so sánh với nhà hàng tiệc cưới để khách thấy tổng chi phí tương đương |
| 06b → thoát | Ngày họ muốn đã bị đặt | Nút "Notify me if this date opens up" (thu email - micro-conversion) + gợi ý 3 ngày gần nhất còn trống |
| Tour form → bỏ giữa | Form quá dài | ≤8 trường. Block "What happens on a tour" bên cạnh để giảm lo lắng. |
| Sau tour → im lặng | Không có bước tiếp theo rõ | Email trong 24 giờ có link `/reserve` với ngày đã điền sẵn + báo giá PDF |

## 3.2. P2 - Chụp ảnh grad (mua theo tập thể, quyết định nhanh)

```
TikTok / studio ảnh / Facebook group trường
        ▼
02C PHOTOSHOOTS  ── grid nhiều góc chụp ở hero
        ▼
"Photo Spots" (8 góc + giờ vàng theo mùa)   ← block bán hàng chính
        ▼
"For grad classes" (giá theo lớp $520/45 người ≈ $11,50/người)
        ▼
06b AVAILABILITY  ── chọn ô GIỜ, không chỉ ngày
        ▼
╔═══════════════════════════════════════════╗
║ 14 RESERVE - đặt cọc trực tiếp        ★★  ║  ← KHÔNG cần tham quan trước
╚═══════════════════════════════════════════╝
```

**Vì sao luồng này khác P1:** giá trị đơn hàng nhỏ ($180-520), người quyết định là học sinh hoặc studio, và họ quyết định trong một buổi tối. Bắt họ đặt lịch tham quan sẽ mất khách. → **Cho đặt cọc trực tiếp.**

**Ba thứ phải có trên trang này để bán được:**
1. **Số lượng góc chụp, kèm ảnh mẫu từng góc** - khách chọn địa điểm chụp bằng cách đếm số bối cảnh
2. **Giờ vàng theo từng góc, theo từng tháng** - chi tiết chuyên nghiệp mà không đối thủ nào có (ở Edmonton golden hour dịch từ 10 PM tháng 6 xuống 4 PM tháng 12)
3. **Giá chia đầu người** - hiển thị `$520 / 45 students = $11.50 each`. Đây là con số học sinh dùng để thuyết phục cả lớp.

## 3.3. P3 - Glamping

```
Google "glamping near Edmonton" / TikTok
        ▼
02B GLAMPING
        ▼
"Amenities" ── ★ ẢNH THẬT NHÀ VỆ SINH VÀ VÒI SEN NƯỚC NÓNG
        ▼           (không có ảnh = khách giả định tệ = mất khách)
"Mosquito control" ── nỗi sợ thứ 2 ở Alberta
        ▼
06b AVAILABILITY (chỉ hiện 01/05 - 15/10)
        ▼
╔═══════════════════════════════╗
║ 14 RESERVE + cọc          ★★  ║
╚═══════════════════════════════╝
```

## 3.4. P4 - Doanh nghiệp (giọng điệu hoàn toàn khác)

```
Google "corporate event venue Edmonton" / LinkedIn / giới thiệu
        ▼
02D CORPORATE  ── ảnh nhóm doanh nghiệp, KHÔNG dùng ảnh cưới
        ▼
"Capacity by setup" ── bảng: theater / classroom / rounds / workshop / cocktail
        ▼
"Technical specs" ── Wi-Fi Mbps, kW, projector, generator
        ▼
"Rain plan" ── lý lẽ riêng: đoàn đã book xe, không thể hoãn
        ▼
"Admin requirements" ── ★ GST invoice · formal contract · PDF quote · COI
        ▼
11 INFO PACK (PDF) ── đổi email; họ cần file để trình cấp trên
        ▼
╔═══════════════════════════════════════╗
║ Request a formal quote            ★★  ║
╚═══════════════════════════════════════╝
   Form riêng: company name · GST/BN · headcount · date · event type
```

**Điều dễ bỏ sót nhất:** nếu không có block "Admin requirements", bạn mất **toàn bộ** phân khúc này. Người tổ chức doanh nghiệp không thể đặt một venue không xuất được hóa đơn GST - dù venue đẹp đến đâu.

## 3.5. P5 - Vendor (đối tác)

```
Từ trang 08 VENDORS, hoặc từ đồng nghiệp giới thiệu
        ▼
08b BECOME A VENDOR
        ▼
"Tiers & benefits" (Listed / Preferred / Signature)
        ▼
"Download technical pack" ── ★ sơ đồ PDF, kW, kích thước, giờ load-in
        ▼         (Vendor sẽ giới thiệu bạn cho khách của họ nếu bạn dễ làm việc)
╔═══════════════════════════════╗
║ Vendor application form   ★★  ║
╚═══════════════════════════════╝
```

---

# PHẦN 4. ĐẶC TẢ TỪNG TRANG

Ký hiệu: **★** = CTA chính của trang.

---

## 01 · HOME `/`

**Mục tiêu:** 5 giây đầu - khách hiểu *đây là gì, ở đâu, khác gì*. 30 giây tiếp - phân luồng về đúng dòng dịch vụ.

| # | Block | Nội dung | Ghi chú thiết kế |
|---|---|---|---|
| 1 | **Hero** | Video toàn cảnh đồi (hoặc 3-slide nếu video quá nặng). H1: *"Edmonton's hilltop venue for weddings, gatherings and long northern evenings."* Sub: *"22 minutes from downtown. Bring any caterer. Rain-proof glasshouse."* | H1 phải chứa **loại hình + Edmonton**. `.ov-scrim-bottom`. Video ≤3 MB, poster, không autoplay mobile. |
| 2 | **Trust bar** | `22 min from downtown` · `Rain-proof glasshouse` · `One event per day` · `Bring any caterer` | Dải mảnh ngay dưới hero, nền `--sky-100` |
| 3 | **4 service cards** | Weddings *from $2,900* · Glamping *from $55/night* · Photoshoots *from $180* · Corporate *from $1,900* | **Hiện giá khởi điểm ngay tại card.** Accent bar theo dòng. `--ar-wide`. |
| 4 | **★ USP: Rain** | Slider so sánh cùng một góc: nắng ngoài trời ↔ mưa trong nhà kính. Copy: *"June is Edmonton's best month to marry. It's also its wettest. We built the glasshouse so you don't have to choose."* → link `/venue/rain-plan` | **Block quan trọng nhất trang chủ.** Đặt ở fold thứ hai, không đẩy xuống dưới. |
| 5 | **Northern light** | *"In June, the sun sets at 10:08 PM."* + ảnh golden hour 21:30 + 1 dòng giải thích 17 giờ ánh sáng | Dữ kiện thiên văn - không ai bắt chước được. Nền `--ember-100`. |
| 6 | **Stat blocks** | `250` guests outdoors · `160` seated in glasshouse · `6,000` sq ft · `100` parking stalls · `22` min to downtown · `15` acres | `--t-data-lg`, `tabular-nums`. Số liệu tạo tin cậy nhanh hơn tính từ. |
| 7 | **Gallery strip** | 8 ảnh thật + "View all" → 04 | Chỉ ảnh thật của khu |
| 8 | **How it works** | 4 bước: *Book a tour → Hold your date → Choose your own vendors → Show up* | Giải tỏa lo "venue-only nghĩa là tôi tự làm hết à?" |
| 9 | **Featured real event** | 1 case study: ảnh + số khách + mùa + 1 câu cảm nhận | Nếu chưa có sự kiện thật → dùng styled shoot và **ghi rõ** đó là buổi chụp mẫu |
| 10 | **Vendors** | Logo/tên 6-8 vendor + *"…or bring your own. Including halal, South Asian, Filipino and Vietnamese kitchens."* → 08 | Vay uy tín từ vendor; đồng thời nói rõ điểm bán đa văn hóa |
| 11 | **Quick estimate** | Widget 3 câu hỏi → dẫn sang 06 với kết quả đã điền | Giảm ma sát để khách bắt đầu |
| 12 | **Reviews** | 3 review + điểm trung bình | `Review` + `AggregateRating` schema |
| 13 | **Map** | Bản đồ tĩnh (ảnh) + *"18 km / 22 min from downtown Edmonton"* + nút "Get directions" | **Bản đồ tĩnh, nhúng iframe chỉ khi click** - iframe Maps rất nặng |
| 14 | **End CTA** | ★ **Book a tour** · phụ: See availability |

---

## 02A · WEDDINGS `/weddings`

**Persona:** P1. Người phê duyệt là bố mẹ hai bên → cần cả nội dung cảm xúc và nội dung thực dụng.

| # | Block | Nội dung |
|---|---|---|
| 1 | Hero | Ảnh tiệc cưới thật. H1: *"Outdoor weddings in Edmonton - on a hill, in the city."* |
| 2 | **What venue-only means** | Bảng 2 cột: **We provide** / **You choose**. Minh bạch tuyệt đối. Đây là block chống thất vọng và chống tranh chấp. |
| 3 | **Why open vendors matters** | Bảng so sánh với banquet hall: menu · price · décor · exclusivity · flexibility · dietary/cultural requirements |
| 4 | **Bring any caterer** | Nói rõ: *"Halal, South Asian, Filipino, Vietnamese, Middle Eastern - any licensed caterer is welcome."* + yêu cầu giấy phép AHS | **Đây có thể là phân khúc lớn nhất và ít cạnh tranh nhất.** Xứng đáng block riêng, không phải một dòng. |
| 5 | Capacity & setups | 250 ngoài trời (200 ngồi) · 160 ngồi trong nhà kính. **3 sơ đồ setup mẫu:** rounds / cocktail / ceremony+reception |
| 6 | **★ Rain plan** | Block nổi bật. *"Rain? Your wedding still happens. We don't postpone."* → `/venue/rain-plan` |
| 7 | What's on site | Dance floor (20×20 ft) · Power (100 kW, ổ ở 6 vị trí) · Mobile wood bar · Garden lighting · 6 washrooms with hot water · 60 kW standby generator · Bridal prep room · Fire pit |
| 8 | **For older guests & kids** | Level path from parking · covered seating · distance parking→ceremony · lit walkways after dark | **Block này dành cho bố mẹ - người phê duyệt.** Thường bị bỏ qua và là lý do venue bị loại. |
| 9 | Sample day timeline | 8 AM vendor load-in → ceremony → dinner → **10 PM outdoor music off** → glasshouse until 1 AM → 2 AM everyone out | Đặt kỳ vọng, giảm câu hỏi lặp |
| 10 | Pricing summary | Ma trận mùa × ngày + link calculator |
| 11 | Real weddings | 3 case study |
| 12 | Wedding vendors | Lọc directory theo loại |
| 13 | FAQ (10 câu) | Rain? · Own caterer? · Liquor licence (AGLC SEL $25, khách tự xin)? · Music curfew? · Parking? · Vendor not on your list? · Deposit? · Cancellation? · Fireworks? · Winter weddings? | `FAQPage` schema |
| 14 | CTA | ★ **Book a tour** · phụ: See availability · Download Info Pack |

---

## 02B · GLAMPING `/glamping`

| # | Block | Nội dung |
|---|---|---|
| 1 | Hero | Lều lúc hoàng hôn / đêm có sao |
| 2 | Two options | Card A: Bell tent (sleeps 2 / sleeps 4, giá/đêm) · Card B: Bring-your-own tent site |
| 3 | **★ Amenities - ẢNH THẬT** | Washrooms + **hot showers (ảnh thật, sáng, sạch)** · Fire pit · Outdoor seating · Yard games · Parking beside your tent · Power outlets | **Ảnh nhà vệ sinh là yếu tố chốt đơn số 1 của glamping.** Không có ảnh = khách giả định tệ. |
| 4 | Inside the tent | Queen bed · mattress · bedding · lamp · fan · outlet · **mosquito netting** · side table |
| 5 | **Mosquito control** | Nói rõ biện pháp: CO₂ traps, fans, citronella | Phàn nàn phổ biến nhất ở Alberta tháng 6-8. Xử lý chủ động = tin cậy. |
| 6 | Food: 3 options | Bring & grill (rent BBQ) · Order from a preferred caterer · Add-on BBQ set |
| 7 | Sample night | Check-in 3 PM → fire → stars → sunrise → check-out 11 AM |
| 8 | What to bring / not bring | Checklist tải về được |
| 9 | Night safety rules | Fire, flashlight, restricted areas, on-site night phone number |
| 10 | Season note | **Open May 1 - Oct 15** - nói rõ, đừng để khách hỏi vào tháng 12 |
| 11 | Pricing + availability widget | |
| 12 | Gallery | |
| 13 | FAQ | Rain? · Cell signal? · Kids? · Pets ($50/night)? · How far are the washrooms? · Hot water? |
| 14 | CTA | ★ **Reserve & pay deposit** |

---

## 02C · PHOTOSHOOTS `/photoshoots`

| # | Block | Nội dung |
|---|---|---|
| 1 | Hero | **Grid nhiều góc chụp khác nhau** - chứng minh "một địa điểm, nhiều bối cảnh" |
| 2 | Three tiers | Grad/student · Couples/pre-wedding · Commercial. Mỗi tier: 2h / 4h / full day |
| 3 | **★ Photo Spots (8 điểm)** | The Ridge · The Glasshouse · Aspen Row · The Lawn · The Boardwalk · The Bar Cart · Fire Circle · Winter White. Mỗi điểm: ảnh mẫu + tên + **best light by month** | **Block bán hàng chính.** Bảng golden-hour theo tháng là chi tiết chuyên nghiệp mà đối thủ không có. |
| 4 | Golden hour table | Bảng: tháng → giờ vàng bắt đầu/kết thúc. Ghi chú: *"June: 8:30-10:08 PM. December: 3:30-4:20 PM."* | Nhiếp ảnh gia sẽ nhớ bạn vì bảng này |
| 5 | On-site facilities | Changing room with mirror + outlets · Washrooms · Storage · Parking · **Glasshouse (shoot indoors when it rains)** |
| 6 | **For grad classes (B2B)** | Class package: up to 45 students, 3 hours, **$520 → $11.50 per student**. Suggested 3-hour itinerary. Separate form for class rep / school. | **Kênh doanh thu chính của dòng C.** Đừng để lẫn vào nội dung B2C. |
| 7 | **For photo studios (B2B)** | Partner rate −20% at ≥6 bookings/year. Fast-booking process. → 08b | Studio dẫn khách đến - chăm sóc riêng |
| 8 | Shoot rules | Max people per group · props allowed · **drone allowed with RPAS Basic + 48h notice** · restricted areas · overtime $120/h |
| 9 | Availability with time slots | Widget hiện ô giờ, không chỉ ngày |
| 10 | Gallery filtered by spot | |
| 11 | FAQ | Rain (glasshouse)? · Reschedule? · Group size? · Speakers allowed? · Drone? |
| 12 | CTA | ★ **Pick a time & reserve** |

---

## 02D · CORPORATE `/corporate`

Giọng điệu: **thực dụng, số liệu, tài liệu tải về.** Người đọc trang này phải đi trình cấp trên.

| # | Block | Nội dung |
|---|---|---|
| 1 | Hero | Ảnh nhóm doanh nghiệp / workshop ngoài trời. **Không dùng ảnh cưới.** |
| 2 | Five event types | Team building · Outdoor offsite/meeting · Year-end party · Product launch · Wellness retreat |
| 3 | **Capacity by setup** | Bảng: rounds 160 · theater 220 · classroom 120 · workshop circle 60 · cocktail 220 · yoga 45 | Người tổ chức doanh nghiệp cần **đúng** bảng này |
| 4 | Technical specs | Wi-Fi 300 Mbps · 100 kW power · projector + screen · microphones · flipchart · 60 kW standby generator | |
| 5 | **Rain plan** | Lý lẽ riêng cho dòng này: *"Your team has already booked the bus. We don't postpone."* | Đây là lý do dòng D chọn bạn thay vì một bãi cỏ khác |
| 6 | Packages | Half day (4h, ≤60) $1,900 · Full day (8h, ≤100) $3,400 · Full day (≤200) $4,800 · 2 days 1 night (≤40) $6,900. Mỗi gói có lịch trình mẫu. | Doanh nghiệp mua theo gói, không theo giờ |
| 7 | Catering for groups | 3 caterer có kinh nghiệm phục vụ đoàn |
| 8 | **★ Admin requirements** | **GST invoice · formal contract with 30-day terms · PDF quote with letterhead · company transfer/cheque accepted · Certificate of Insurance available on request** | **Thiếu block này = mất toàn bộ phân khúc** |
| 9 | Weekday advantage | *"Mon-Thu rates are 35-50% lower than Saturday."* | Đúng chiến lược lấp weekday |
| 10 | Download Info Pack | → 11 |
| 11 | CTA | ★ **Request a formal quote** - form: company · GST/BN · headcount · date · event type · contact |

---

## 03 · ADD-ONS `/add-ons`

Grid, mỗi món: ảnh · tên · đơn vị · giá · thời gian đặt trước. Nút **"Add to estimate"** đồng bộ với calculator ở 06.

Nhóm: **Food & fire** (BBQ grill, firewood, dinnerware) · **Equipment** (projector, extra lighting, extra generator) · **Experience** (acoustic night, outdoor movie, yard games) · **Logistics** (shuttle, cleaning, overtime, early setup, rehearsal slot).

---

## 04 · GALLERY `/gallery`

**Trang được xem nhiều thứ hai sau trang chủ.**

| # | Block | Nội dung |
|---|---|---|
| 1 | **Filters** | All · Weddings · Glamping · Grad · Glasshouse · Aerial · At night · **Rainy day** · **Winter** | Filter "Rainy day" và "Winter" chứng minh USP bằng hình ảnh - đây là hai filter không venue nào khác có |
| 2 | Masonry grid | Lazy load, click mở lightbox, điều hướng bàn phím, `--ar-*` khóa tỷ lệ |
| 3 | **Vendor credit** | Mỗi ảnh ghi tên nhiếp ảnh gia + đơn vị trang trí, **có link tới hồ sơ vendor** | Đúng đạo đức + internal link tốt cho SEO + vendor sẽ chủ động chia sẻ |
| 4 | Real Events | 3-6 case study card → 04b |
| 5 | CTA | ★ **Book a tour** |

**04b · Case study `/gallery/[slug]`**
Ảnh bìa → quick facts (guests, date, outdoor/glasshouse, season, weather that day) → câu chuyện 200-300 chữ → bộ ảnh → **danh sách vendor có link** → 1 câu cảm nhận khách → CTA.

> **Vì sao case study quan trọng hơn gallery đơn thuần:** nó chứng minh bạn **vận hành thành công**, không chỉ có mặt bằng đẹp. Trường "weather that day" đặc biệt giá trị - một case study ghi *"It rained all afternoon"* là bằng chứng mạnh hơn mọi câu marketing.

---

## 05 · THE VENUE `/venue`

| # | Block | Nội dung |
|---|---|---|
| 1 | Hero | Ảnh drone toàn khu |
| 2 | **Interactive site map** | SVG hotspot: Parking → Entry → Event Lawn → Glasshouse → Washrooms → Glamping → Fire Pit → Changing Room. Click → panel: ảnh + mô tả + số liệu. **Ranh giới nhà chủ hộ đánh dấu "Private - not part of the event site."** | Bản đồ tĩnh không truyền tải được không gian. **Bắt buộc: mỗi hotspot focus được bằng Tab + có bảng text tương đương** cho screen reader. |
| 3 | Spec table | 15 acres · glasshouse 100×60 ft · 6,000 sq ft · ridge 5.5 m · 100 kW · 6 washrooms · 110 parking · 300 Mbps · elevation | Vendor và khách doanh nghiệp cần đúng bảng này |
| 4 | Privacy policy on site | *One event per day · owner's residence outside the event map · separate traffic flow* |
| 5 | Sub-page links | → 05a Glasshouse · → 05b Rain Plan · → 05c 360° Tour |
| 6 | **Download technical drawings** | PDF: dimensions, outlet locations, water points, load-in route, vendor access hours | Vendor sẽ đề xuất bạn với khách của họ nếu bạn dễ làm việc |
| 7 | CTA | ★ **Book a tour** |

**05a · The Glasshouse `/venue/glasshouse`**
Structure & materials · **snow load rating (Alberta Building Code)** · ventilation (curtains, axial fans) · **heating (2 propane units - this is what makes winter bookings possible)** · capacity by setup · daylight vs night lighting · floor · power · photos day/night/rain/snow · 360° interior.

> Nêu rõ thông gió và sưởi. Nhà kính không thông gió = lò hấp buổi trưa tháng 7. Nhà kính có sưởi = bán được 12 tháng thay vì 6.

**05b · RAIN PLAN `/venue/rain-plan` ★ - trang USP mạnh nhất**

| # | Block | Nội dung |
|---|---|---|
| 1 | H1 thẳng thắn | *"Rain? Your event still happens."* |
| 2 | **Before/after slider** | Cùng một góc: nắng ngoài trời ↔ mưa trong nhà kính |
| 3 | **The local fact** | *"June is Edmonton's wettest month - around 70-94 mm. It is also the most popular month to marry. We built the glasshouse for exactly that reason."* | Dữ kiện địa phương, kiểm chứng được. Không đối thủ nào ngoài thành phố nói được rõ như vậy. |
| 4 | **Video of a real event in the rain** | Bằng chứng mạnh nhất có thể có | Nếu chưa có → ưu tiên ghi lại sự kiện mưa đầu tiên |
| 5 | **The switch process** | 7 days out: coordinator sends forecast · 48 h: preliminary call with client + vendors · **10 AM on event day: final decision** · switch completed in ≤90 min | Khách sợ **sự hỗn loạn**, không sợ mưa. Cho họ thấy quy trình. |
| 6 | Written commitment | Trích đúng điều khoản hợp đồng |
| 7 | **Where the line is** | Bảng: ordinary rain/snow/wind → **event proceeds** ‖ ECCC **Warning** (not Watch) · Blizzard/Winter Storm Warning · Extreme Cold/Heat Warning · **AQHI 10+ wildfire smoke** · municipal prohibition → **free date transfer within 18 months** | Minh bạch ngăn tranh chấp. Điều khoản khói cháy rừng là điểm đối thủ thường không có. |
| 8 | CTA | ★ **Book a tour** |

**05c · 360° Tour `/venue/tour`**
Nhúng ≥4 điểm: inside the glasshouse looking out · centre of the event lawn · glamping area · from parking looking in. **Chỉ tải iframe khi click.** Có ảnh tĩnh dự phòng.

---

## 06 · PRICING `/pricing`

| # | Block | Nội dung |
|---|---|---|
| 1 | Pricing principles | 3 câu: transparent · weekdays cost less · **doesn't include food, décor or AV - because you choose those** |
| 2 | Three tables | Per-day (weddings, corporate) · per-hour (photoshoots) · per-night (glamping). Mỗi bảng chia mùa × ngày. Ô peak nền `--ember-100`. **Ghi rõ "+GST".** |
| 3 | **Include / Exclude** | 2 cột đối chiếu, icon ✓/✕ | Nguồn tranh chấp lớn nhất - xử lý ngay tại trang giá |
| 4 | **What you'll spend elsewhere** | Bảng ước lượng trung thực: tables & chairs $1,200-2,000 · catering $45-90/person · décor $800-3,000 · AV/DJ $900-1,800 · bartender $1,000-1,400 · liquor licence $25 | **Không đối thủ nào làm điều này.** Nó khiến khách tin bạn, và nó ngăn cú sốc ngân sách về sau - đây là nguyên nhân số 1 khiến deal chết ở phút cuối. |
| 5 | **★ Estimate calculator** | Xem đặc tả ở Phần 5 |
| 6 | Add-ons | Grid tick chọn, tự cộng vào dự toán |
| 7 | Deposit & payment | Tóm tắt + link → 07 |
| 8 | After results | Hiện dự toán **trước**, rồi mới mời để lại email nhận PDF | **Đúng thứ tự: cho giá trị trước, xin thông tin sau.** Bắt điền email trước khi xem giá làm mất khoảng một nửa lượng khách. |
| 9 | CTA | ★ **See availability for your date** → 06b |

**06b · AVAILABILITY `/pricing/availability`**

| Yêu cầu | Chi tiết |
|---|---|
| 4 trạng thái | **Available** (green) · **On hold** (ember) · **Booked** (stone) · **Closed** (grey). Mỗi trạng thái có **màu + nhãn chữ + pattern** - không chỉ màu. |
| Bảo mật | **Không hiển thị khách là ai hay sự kiện gì.** Chỉ trạng thái. |
| Lọc theo dòng | Weddings / Glamping / Photoshoots / Corporate |
| **Quy tắc khóa** | Ngày có dòng A (hoặc D cả ngày) ở trạng thái holding/confirmed → **tự động khóa cả 3 dòng còn lại.** Thực thi ở database, không ở frontend. |
| Ô giờ | Dòng C hiện ô giờ trong ngày, không chỉ ngày |
| Mùa | Dòng B chỉ hiện 01/05 - 15/10 |
| Click ngày trống | Mở `/reserve` với ngày đã điền sẵn |
| Ngày đã đặt | Nút **"Notify me if this date opens up"** → thu email (micro-conversion tốt) + gợi ý 3 ngày gần nhất còn trống |

---

## 07 · POLICIES & FAQ `/policies`

Accordion theo nhóm, **mỗi mục có anchor id riêng** để gửi link cho khách:

`#deposit` Deposit & payment · `#cancellation` Cancellation & date change · `#weather` **Weather & force majeure** · `#insurance` Insurance & liability · `#liquor` Liquor (AGLC SEL) · `#noise` Noise & curfew · `#waste` Waste & cleanup · `#privacy-boundary` Private areas · `#fire` Fire, smoking, fireworks, sky lanterns · `#alcohol` Alcohol service (ProServe) · `#kids-pets` Children & pets · `#drone` Drone & aerial · `#decor` Décor restrictions (no nails, enclosed candles only, biodegradable confetti) · `#vendors` Vendor requirements · `#overtime` Overtime & extras · `#faq` General FAQ (25 câu, có ô tìm kiếm)

`FAQPage` schema. Mỗi câu hỏi là `<h3>` để Google trích dẫn được.

---

## 08 · VENDORS `/vendors`

Lọc theo loại: Catering · Bartending & mobile bar · Décor & florals · Rentals (tables, chairs, tents) · AV & DJ · Photography · Videography · Planners · Hair & makeup · Portable washrooms.

Mỗi vendor: logo · tên · loại · 1 dòng · khoảng giá · liên hệ · portfolio link · tier badge. Link chéo tới case study vendor đó tham gia.

**Nêu rõ ở đầu trang:** *"These are suggestions, not requirements. You can bring any licensed vendor - including caterers we've never worked with."* → bảo vệ chính điểm bán của bạn.

★ **See availability** · phụ: *Are you a vendor? Apply* → 08b

**08b · `/vendors/apply`** - Tier benefits · requirements (signed agreement, valid insurance, AHS/ProServe licence where applicable) · **download technical pack** · application form.

---

## 09 · JOURNAL `/journal`

| Danh mục | Mục đích | Ví dụ tiêu đề |
|---|---|---|
| Planning guides | Từ khóa dài, thể hiện chuyên môn | *"Outdoor wedding checklist: 12 things Edmonton couples forget"* |
| Behind the scenes | Xây tin cậy | *"What we do when it rains"* · *"How we heat a glasshouse at −20°C"* |
| Real events | Bằng chứng xã hội | → 04b |
| Local guides | Từ khóa vùng | *"Where your out-of-town guests should stay near us"* |
| Photography | Bắt khách grad | *"8 photo spots and the exact golden hour for each month in Edmonton"* |
| Vendors | Backlink hai chiều | *"Meet the caterers who work here"* |

Mỗi bài: ảnh bìa · thời gian đọc · danh mục · nội dung (`--w-prose` 68ch) · CTA cuối bài · 3 bài liên quan. `Article` schema.

---

## 10 · REVIEWS `/reviews`

Điểm trung bình + số lượng · lọc theo dòng dịch vụ · mỗi review: tên, loại sự kiện, tháng/năm, nội dung, ảnh · nhúng review từ Google Business Profile · **`Review` + `AggregateRating` schema** để hiện sao trên kết quả tìm kiếm.

> Chỉ đăng review thật, có xin phép. Review giả bị phát hiện sẽ phá hủy uy tín của một venue mới nhanh hơn bất cứ điều gì.

---

## 11 · INFO PACK `/info-pack`

Mô tả PDF có gì → form email → gửi link tải.

**Nội dung PDF (12 trang):** Intro · Site map · Technical spec table · Capacity by setup · Pricing · Include/exclude · Rain plan · Deposit & cancellation policy · Preferred vendors · Getting here · Contact.

> **Vì sao cần:** wedding planner và người tổ chức doanh nghiệp cần một file để gửi cho khách/cấp trên của họ. Nếu bạn không có, họ sẽ tự tạo (sai thông tin) hoặc chọn venue khác. Đồng thời đây là công cụ thu email hiệu quả nhất trên site.

---

## 12 · GETTING HERE `/getting-here`

- Bản đồ tĩnh + nút "Get directions"
- **Bảng so sánh thời gian di chuyển:** từ downtown Edmonton · Sherwood Park · St. Albert · Spruce Grove · YEG airport - **và cột so sánh với các venue ngoài thành phố** (90 phút)
- **Vehicle access:** cars ✓ · 16-seat van ✓ · 29-seat coach ✓ · 45-seat coach ✓ · delivery trucks ✓ - nói rõ loại nào lên được, loại nào cần đỗ dưới
- Parking guide: guest lot (100) · coach lot (4) · vendor lot (6) - kèm sơ đồ
- Shuttle add-on: $480 (up to 3 trips)
- **Where guests should stay:** 4-5 khách sạn Edmonton gần nhất + khoảng cách + khoảng giá
- Food, ATM, gas, nearest medical facility
- **Seasonal notes:** winter road conditions · spring thaw · early-morning fog in September

> Cột "so sánh với venue ngoài thành phố" biến trang logistics thành trang bán hàng. Đây là chỗ lợi thế lớn nhất của bạn được thể hiện bằng con số.

---

## 13 · BOOK A TOUR `/book-a-tour`

| # | Block | Nội dung |
|---|---|---|
| 1 | Contact methods | Phone · Email · Instagram · **"We reply within 4 working hours, 9 AM - 8 PM, 7 days"** | Tốc độ phản hồi là yếu tố chốt đơn quan trọng hơn giá |
| 2 | **Tour form (≤8 trường)** | Name · Phone · Email · Interest (4 dòng) · Estimated event date · Estimated guests · **Two preferred tour dates** · Notes |
| 3 | What happens on a tour | 4 bước + ~45 phút + wear flat shoes + what to bring | Giảm lo lắng, tăng tỷ lệ khách thực sự đến |
| 4 | Tour hours | Nêu rõ khung giờ và **by appointment only** | Bảo vệ quyền riêng tư - đây là nhà của bạn |
| 5 | Map + link → 12 | |
| 6 | Confirmation page | Hiện rõ bước tiếp theo + ai sẽ liên hệ + **email tự động kèm Info Pack** | Trang "cảm ơn" trống là cơ hội bị bỏ lỡ |

---

## 14 · RESERVE `/reserve`

Xem chi tiết state machine ở Phần 6.

---

# PHẦN 5. ESTIMATE CALCULATOR - ĐẶC TẢ

## 5.1. Các bước

| Bước | Câu hỏi | Kiểu nhập | Ghi chú |
|---|---|---|---|
| 1 | What are you planning? | 4 thẻ: Wedding · Glamping · Photoshoot · Corporate | |
| 2 | Which date? | Date picker **có màu theo trạng thái**: available / booked / peak season | Nối trực tiếp vào availability data |
| 3 | How many guests? | Slider hoặc nhập số | **Cảnh báo động:** *"Above 160 guests, the rain plan is standing-room only."* |
| 4 | How long? | Chỉ dòng C & D: chọn gói giờ | |
| 5 | Anything else? | Grid add-on tick chọn, giá hiện ngay | |
| 6 | **Your estimate** | **Bảng chi tiết từng dòng** (không chỉ một con số tổng) + deposit + ghi rõ "excludes food, décor, AV" | |

## 5.2. Thứ tự sau khi có kết quả - quan trọng

1. **Hiện đầy đủ bảng dự toán.** Không giấu, không bắt điền email trước.
2. Rồi mới mời: *"Email this estimate as a PDF?"* → thu email.
3. CTA chính: *"See availability for [date]"* → 06b

## 5.3. Chi tiết kỹ thuật

| Yêu cầu | Lý do |
|---|---|
| **Lưu trạng thái vào URL query string** | Khách share được bản dự toán cho bố mẹ / cấp trên xem, và bạn cũng gửi được link kèm giá đã điền. Quyết định thường do nhiều người cùng đưa ra → đây là chi tiết nhỏ nhưng tác động lớn tới tỷ lệ chốt. |
| **Hàm tính giá là pure function dùng chung client + server** | Client hiển thị realtime, server **tính lại và xác thực**. Không bao giờ tin tổng do client gửi lên. |
| Lưu `price_breakdown` (jsonb) vào booking | Để về sau còn giải thích được cho khách con số đến từ đâu |
| Ghi rõ GST | Với khách doanh nghiệp đây là câu hỏi đầu tiên |

## 5.4. Thứ tự áp dụng quy tắc giá - **phải cố định**

```
1. Giá gói gốc                                    base_price
2. × hệ số ngày trong tuần (Mon-Thu / Fri+Sun / Sat)
3. × hệ số mùa (Peak / Shoulder / Winter)
4. + phụ phí ngày lễ (Canada Day, Thanksgiving, Christmas…)
5. + phụ phí bậc số khách (vượt ngưỡng bao gồm)
6. + phụ phí quá giờ
7. + tổng add-on đã chọn
   ─────────────────────────────
   = SUBTOTAL
8. − giảm giá (nếu có mã)
   ─────────────────────────────
   = TOTAL (chưa GST)
9. + GST 5%
   ─────────────────────────────
   = TOTAL DUE
10. + damage deposit (khoản riêng, hoàn lại)
    Deposit to hold = TOTAL × 25%
```

Đổi thứ tự sẽ ra số khác → phải khóa cứng trong code và có unit test.

---

# PHẦN 6. BOOKING WORKFLOW - STATE MACHINE

## 6.1. Luồng 4 bước

```
BƯỚC 1 - Chọn dịch vụ & ngày
  ├─ Chọn service line
  ├─ Calendar chỉ hiện ngày còn nhận (đã áp dụng quy tắc khóa)
  └─ Dòng C: chọn tiếp ô giờ
                    ▼
BƯỚC 2 - Cấu hình
  ├─ Số khách · số giờ · add-on
  └─ ★ Hiện tổng + số tiền cọc CẬP NHẬT TRỰC TIẾP
     (giá luôn hiển thị, không giấu tới bước cuối)
                    ▼
BƯỚC 3 - Thông tin & xác nhận điều khoản
  ├─ Name · Phone · Email
  ├─ (Corporate: Company name + GST/BN)
  ├─ Notes
  └─ ☑ BẮT BUỘC: "I've read the cancellation and weather policy"
     (checkbox có link mở modal - lưu policy_accepted_at)
                    ▼
BƯỚC 4 - Chuyển cọc
  ├─ Số tiền cọc
  ├─ e-Transfer details + reference code (VD: NLH-2027-0416-A)
  ├─ Hạn chuyển: 72 giờ
  └─ Upload biên lai (không bắt buộc, nhưng rút ngắn thời gian xác nhận)
```

## 6.2. State machine

```
                    ┌─────────────┐
   khách submit ───▶│   HOLDING   │  ngày bị khóa tạm thời
                    │             │  hold_expires_at = now + 72h
                    └──┬───────┬──┘
                       │       │
      admin xác nhận   │       │  quá 72h không nhận tiền
      đã nhận cọc      │       │  (cron chạy mỗi giờ)
                       ▼       ▼
              ┌────────────┐  ┌───────────┐
              │ CONFIRMED  │  │  EXPIRED  │ ─▶ ngày nhả về AVAILABLE
              │ ngày khóa  │  └───────────┘     + email nhắc khách
              │ chắc       │
              └──┬──────┬──┘
                 │      │
      sự kiện    │      │  khách hủy
      diễn ra    │      │  (áp policy 5.2)
                 ▼      ▼
        ┌───────────┐  ┌────────────┐
        │ COMPLETED │  │ CANCELLED  │ ─▶ ngày nhả về AVAILABLE
        └───────────┘  └────────────┘
```

## 6.3. Tự động hóa

| Sự kiện | Hành động tự động |
|---|---|
| Khách submit `/reserve` | ① Email khách: xác nhận + e-Transfer info + reference code + tóm tắt policy · ② Thông báo admin (email + tùy chọn SMS/Telegram) · ③ Ngày → `HOLDING`, `hold_expires_at = +72h` |
| 24 giờ trước hết hạn | Email nhắc khách |
| Quá `hold_expires_at` | Cron: → `EXPIRED`, nhả ngày, email thông báo, gợi ý ngày khác |
| Admin bấm "Confirm deposit received" | → `CONFIRMED`, email hợp đồng + invoice, thêm vào calendar |
| 60 ngày trước | Email nhắc thanh toán đợt 2 |
| 14 ngày trước | Email nhắc tất toán + **yêu cầu gửi COI bảo hiểm và bản copy AGLC SEL** |
| 7 ngày trước | Email dự báo thời tiết + giải thích quy trình rain plan |
| 3 ngày sau sự kiện | **Email xin review có link trực tiếp tới Google review** + xin quyền dùng ảnh |
| 7 ngày làm việc sau | Hoàn cọc thiệt hại (hoặc email giải thích nếu trừ) |

## 6.4. Ba quy tắc bắt buộc thực thi ở TẦNG DATABASE

> Không được dựa vào kiểm tra ở frontend. Đây là nơi mất tiền thật nếu sai.

| # | Quy tắc | Cách làm |
|---|---|---|
| 1 | **One event per day** - nếu tồn tại booking dòng A hoặc D-cả-ngày ở trạng thái `holding`/`confirmed` cho một ngày → khóa mọi dòng khác cho ngày đó | Postgres `EXCLUDE` constraint hoặc trigger. Không dựa vào frontend. |
| 2 | **Không đặt trùng ô giờ** cho dòng C | `tstzrange` + `EXCLUDE USING gist` - để Postgres tự chặn chồng lấn |
| 3 | **Tự hết hạn giữ chỗ** | `pg_cron` (Supabase) hoặc Vercel Cron chạy mỗi giờ |

## 6.5. Vì sao chọn hybrid thay vì thanh toán online tự động

| | Hybrid (đã chọn) | Thanh toán tự động |
|---|---|---|
| Khách thấy lịch thật | ✅ | ✅ |
| Khách chốt được ngay | ✅ | ✅ |
| **Bạn giữ quyền từ chối một booking** | ✅ | ❌ |
| Phí cổng thanh toán | ✅ không có | ❌ 2,9% + $0,30 |
| Rủi ro chargeback | ✅ không có | ❌ có |
| Công sức vận hành | ⚠️ phải đối chiếu tiền thủ công | ✅ tự động |

Với sản phẩm giá cao và quy tắc một-sự-kiện-mỗi-ngày, **bạn cần quyền từ chối** - ví dụ ngày đó có việc gia đình, hoặc khách có yêu cầu bạn không phục vụ được. Thanh toán tự động lấy mất quyền đó. Nhưng khác với form inquiry thuần, khách vẫn thấy lịch thật và chốt được ngay - không mất khách vì phải chờ.

---

# PHẦN 7. THÀNH PHẦN UI TOÀN CỤC

| Thành phần | Đặc tả |
|---|---|
| **Header (desktop)** | Logo · Nav: Weddings / Glamping / Photoshoots / Corporate / Venue ▾ / Pricing / Vendors / Journal · Language switcher (`English · Français · 中文 · Tiếng Việt` - **không dùng cờ**) · CTA "Book a tour" |
| **Header (mobile)** | Logo · phone icon · hamburger. CTA nằm ở thanh dính dưới. |
| **★ Mobile sticky bar** | 3 nút chia đều: **Message** · **Call** · **See availability**. `--sh-sticky`. **Đây là khu vực chuyển đổi cao nhất trên mobile - component cấp 1.** |
| **Trust bar** | Dưới hero mọi trang dịch vụ: `22 min from downtown · Rain-proof glasshouse · One event per day · Bring any caterer` |
| **Footer** | 4 cột: Contact + address + map · Services · Info (Policies, FAQ, Vendors, Journal, Info Pack) · Newsletter + language. Nền `--sky-800`. |
| **Breadcrumb** | Mọi trang trừ trang chủ. `BreadcrumbList` schema. |
| **Skip link** | `Skip to main content` - đầu DOM, hiện khi focus |
| **Cookie/analytics notice** | Bắt buộc vì dùng GA4 và thu email |
| **404** | Không để trống: 4 link phổ biến + ô tìm kiếm + CTA liên hệ |

---

# PHẦN 8. SEO & STRUCTURED DATA

## 8.1. Structured data theo trang

| Schema | Trang |
|---|---|
| `LocalBusiness` + `EventVenue` (kèm `address`, `geo`, `openingHours`, `maximumAttendeeCapacity`, `amenityFeature`, `priceRange`) | Home |
| `Service` + `Offer` (có `priceRange`) | 4 trang dịch vụ |
| `FAQPage` | 07 + phần FAQ trên các trang dịch vụ |
| `Review` + `AggregateRating` | 10 + Home |
| `ImageObject` | Gallery |
| `Article` | Journal |
| `BreadcrumbList` | Mọi trang con |
| `Event` | Nếu bán vé đêm nhạc / chiếu phim ngoài trời |

## 8.2. Meta & kỹ thuật

- `title` ≤60 ký tự, `description` ≤155 - viết tay cho 6 trang quan trọng nhất
- H1 trên trang dịch vụ chứa **loại hình + Edmonton**
- `canonical` mọi trang · `hreflang` đủ 4 locale + `x-default`
- Open Graph riêng cho mỗi trang chính - **quan trọng vì venue được share nhiều qua Messenger/WeChat/Zalo**
- `sitemap.xml` tự sinh có cả 4 locale · `robots.txt` chặn `/admin`
- Google Business Profile liên kết với website; nộp sitemap qua Search Console
- Ảnh có `alt` mô tả thật, tên file có nghĩa

## 8.3. Từ khóa → trang đích

| Nhóm từ khóa | Trang đích |
|---|---|
| `outdoor wedding venue Edmonton` · `hilltop wedding venue Edmonton` | 02A |
| **`bring your own caterer wedding venue Edmonton`** · `open vendor venue Alberta` · **`halal wedding venue Edmonton`** | 02A (block Bring any caterer) |
| **`wedding venue Edmonton rain plan`** · `indoor backup outdoor wedding` | 05b |
| `grad photo location Edmonton` · `graduation photoshoot venue Edmonton` | 02C |
| `glamping near Edmonton` · `camping in Edmonton with showers` | 02B |
| `corporate event venue Edmonton outdoor` · `team building venue Edmonton` | 02D |
| `wedding venue in Edmonton city limits` | 12 + Home |

> **Chiến lược:** đừng cạnh tranh `wedding venue Edmonton`. Thắng ở **`bring your own caterer`**, **`rain plan`**, **`in city limits`**, **`halal`**, và ba ngôn ngữ ngoài tiếng Anh. Lượng tìm thấp hơn nhưng ý định mua cao hơn nhiều.

---

# PHẦN 9. ANALYTICS

| Loại | Sự kiện GA4 |
|---|---|
| **Vi mô** | `gallery_view_5` · `calculator_start` · `calculator_complete` · `virtual_tour_open` · `map_view` · `availability_check` · `rain_plan_view` · `sitemap_hotspot_click` |
| **Trung gian** | `info_pack_download` · `estimate_email_submit` · `availability_alert_signup` · `newsletter_signup` |
| **Chính** | `tour_request` · `booking_started` · `booking_submitted` · `corporate_quote_request` · `vendor_application` |
| **Ngoài web** | `phone_click` · `whatsapp_click` · `wechat_click` · `directions_click` · `instagram_click` |

**Bảng theo dõi hằng tuần - 5 số, không nhiều hơn:**
1. Khách truy cập theo nguồn
2. `calculator_complete` ÷ lượt xem `/pricing`
3. `tour_request` + `booking_submitted`
4. Tỷ lệ tour → cọc (từ CRM, không từ GA)
5. 5 trang có exit rate cao nhất

> Không thêm chỉ số nào bạn không định hành động dựa trên nó.

---

# PHẦN 10. THỨ TỰ BUILD

## MVP - bắt buộc để launch

☐ Setup Next.js + Tailwind + design token từ `03b-design-tokens.json`
☐ Supabase: schema + RLS + storage
☐ `next-intl` với 4 locale (giai đoạn này: EN đầy đủ, 3 ngôn ngữ còn lại làm trang tầng 1)
☐ **01 Home** · **02A Weddings** · **02B Glamping** · **02C Photoshoots** · **02D Corporate**
☐ **05 Venue** · **05b Rain Plan** *(ưu tiên cao - đây là USP)*
☐ **06 Pricing** + Include/Exclude + "What you'll spend elsewhere"
☐ **07 Policies** (accordion có anchor)
☐ **12 Getting Here** (có bảng so sánh thời gian di chuyển)
☐ **04 Gallery** + lightbox
☐ **13 Book a Tour** (form + email tự động + chống spam)
☐ **11 Info Pack** + PDF
☐ Mobile sticky bar + trust bar + footer
☐ SEO: meta, sitemap 4 locale, LocalBusiness + FAQPage schema
☐ GA4 + Search Console

## Nên có ở MVP

☐ **05 Estimate calculator**
☐ **06b Availability calendar** (chỉ đọc)
☐ **08 Vendors**
☐ Admin tối thiểu: `/admin/calendar` + `/admin/inbox`

## Giai đoạn 2

☐ **14 Reserve** full 4 bước + cron hết hạn
☐ **04b** Case studies
☐ **05 Interactive site map** (SVG hotspot + bảng text tương đương)
☐ **05c** 360° tour
☐ **10 Reviews**
☐ **08b** Vendor apply + technical pack PDF
☐ **09 Journal**
☐ Hoàn thiện FR / ZH / VI cho trang tầng 1
☐ Weather comparison slider

---

# PHẦN 11. CHECKLIST TRƯỚC KHI LAUNCH

**Nội dung**
☐ Không còn 🔴 hay `⬜` nào trên trang public
☐ Giá khớp với `02-...-BAN-TAM-THOI.md` Phần 2
☐ Chính sách đã qua rà soát luật sư Alberta
☐ Mọi ảnh có `alt` mô tả thật
☐ Không dùng ảnh stock ở bất kỳ trang chính nào
☐ Nếu dùng ảnh styled shoot → **ghi rõ** đó là buổi chụp mẫu

**Kỹ thuật**
☐ Lighthouse mobile ≥90 (Performance & Accessibility)
☐ Mọi form gửi được và có email về
☐ RLS bật trên **tất cả** bảng; `bookings`/`inquiries` chặn hoàn toàn với anon key
☐ `/admin` chặn được khi chưa đăng nhập + `noindex` + chặn trong `robots.txt`
☐ Sitemap có cả 4 locale · `hreflang` đúng
☐ 404 không trắng
☐ **Test hệ overlay trên ảnh tuyết** (trường hợp khó nhất)
☐ Test dấu tiếng Việt `ễ ộ ườ ẫ ỹ` ở cả Fraunces và Plus Jakarta Sans
☐ Test chuỗi FR dài nhất không tràn nút
☐ Test `lang="zh"` với line-height 1.8
☐ Test trên iPhone Safari + Android Chrome **thật**, không chỉ DevTools
☐ Test trên 4G thật **ở đúng vị trí đồi**

**Vận hành**
☐ Người trả lời inquiry đã sẵn sàng, biết cam kết 4 giờ
☐ Google Business Profile đã xác minh, ≥40 ảnh
☐ Hợp đồng mẫu đã có
☐ Thông tin e-Transfer đúng
☐ **Chạy thử toàn bộ luồng `/reserve` một lần với booking giả** - kể cả cron hết hạn
☐ Test khôi phục database backup một lần
