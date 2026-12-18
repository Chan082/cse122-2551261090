# Bài 21 - Bố cục cổng thông tin 4 vùng với CSS Grid Areas
## Description (Mô tả)

Trang tĩnh mô phỏng giao diện **Hệ thống bài tập lập trình Web** gồm header đỏ đô full-width (logo + tiêu đề trắng), sidebar trái đỏ sẫm rộng `200px`, vùng nội dung chính nền trắng và cột quảng cáo phải rộng `180px`. Sau tiêu đề đỏ **“Bài tập HTML cơ bản”** là banner vàng nhạt chứa `Đảo chuỗi • Phân tích chuỗi • Tìm và thay thế`, tiếp theo là card trắng viền xám bo góc với dòng “Thiết kế trang web có nội dung như sau:” và hai dòng căn giữa. Bài **không dùng JavaScript**: các mục menu và bài tập là liên kết tĩnh; ảnh lỗi vẫn giữ nguyên nền, hiện icon ảnh hỏng cùng tên trong ô ảnh.

## Demo (Ảnh chụp giao diện)

![Giao diện Bài 21 - Bố cục cổng thông tin 4 vùng với CSS Grid Areas](preview.png)

## Structure (Cấu trúc)

```text
ex21/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── LogoTT.gif
│   ├── Nen_banner.jpg
│   ├── Qcao01.gif
│   └── Qcao02.gif
├── preview.png
└── README.md
```

Chỉ có 3 phần chính: `index.html`, `css/style.css`, `images/`. 

## Techniques (Kỹ thuật chính)

- HTML ngữ nghĩa: `header.banner`, `nav.sidebar`, `main.main`, `aside.ads` trong `.app`.
- Layout bằng CSS Grid Areas:
  ```css
  grid-template-columns: 200px minmax(0, 1fr) 180px;
  grid-template-areas:
      "banner banner banner"
      "menu   main   ads";
  ```
- Header `.banner`: nền đỏ `#C62828`, logo `images/LogoTT.gif` (`alt="Logo"`), tiêu đề trắng cỡ `28px`.
- Sidebar `.sidebar`: gradient `#B71C1C → #8E1616`, 4 liên kết; mục đầu có lớp `.is-active` với viền trái vàng `#FFD54F`.
- Main `.main`: tiêu đề đỏ `#C62828`, `.task-banner` nền vàng `#FFF59D` bo góc chứa 3 liên kết bài tập, `.content-card` nền trắng viền `#D6DCE2` bo góc chứa nội dung căn giữa.
- Ads `.ads`: nền `#F3F3F3`, khoảng cách giữa 2 ảnh `0.5cm`; ảnh `Qcao01.gif` / `Qcao02.gif` có `alt="Quảng cáo 1/2"`, `aspect-ratio: 200 / 160` nên ô ảnh giữ kích thước khi lỗi.
- Responsive: `@media (max-width: 980px)` đưa cột quảng cáo xuống dưới; `@media (max-width: 700px)` gộp về 1 cột (`banner/menu/main/ads`); tinh chỉnh thêm dưới `420px`.
- Font sans-serif (`Arial, Helvetica, "Segoe UI"`), biến CSS trong `:root`, không phụ thuộc thư viện ngoài.

## Installation (Cài đặt)

Không cần cài đặt thư viện. Chỉ cần trình duyệt hiện đại.

Tùy chọn (cần Node.js): `npx serve ex21`

## Usage (Cách chạy)

Mở trực tiếp file `index.html` bằng trình duyệt hiện đại (Chrome/Edge/Firefox).

Nếu đang ở trong thư mục `ex21/`:

```bash
npx serve .
```

## Đối chiếu yêu cầu

| Yêu cầu | Trạng thái |
| --- | --- |
| Cấu trúc `index.html`, `css/style.css`, `images/` | Đạt |
| Không có JavaScript (`js/`, `<script>`) | Đạt |
| Header đỏ full-width, logo + tiêu đề trắng “Hệ thống bài tập Lập trình Web” | Đạt |
| Sidebar trái ~200px, 4 mục, có active state | Đạt |
| Main trắng: tiêu đề đỏ, banner vàng 3 bài tập, card viền xám bo góc | Đạt |
| Cột phải ~180px: 2 ảnh quảng cáo, cách nhau `0.5cm` | Đạt |
| Ảnh lỗi hiện icon + tên (`Logo`, `Quảng cáo 1`, `Quảng cáo 2`) trên cùng nền | Đạt |
| Dùng CSS Grid/Flexbox, responsive cơ bản | Đạt |

## Author / Contact (Tác giả / Liên hệ)

- **Full name**: Đặng Phương Trang
- **Student ID**: 2551261090
- **Email**: 146441701+Chan082@users.noreply.github.com
- **GitHub**: [@Chan082](https://github.com/Chan082)
- **Course**: CSE122 - Lập trình Web
