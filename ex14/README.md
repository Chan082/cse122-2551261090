# Bài 14 - 6 kỳ quan thiên nhiên Việt Nam

## Description (Mô tả)

Trang giới thiệu **6 kỳ quan thiên nhiên Việt Nam** bằng lưới 3 cột. Phần đầu là thẻ `<header>` với tiêu đề vàng trên nền xanh lá, tiếp theo là đoạn dẫn nhập `p.dannhap` và khối lưới `div.luoiky-quan` chứa 6 thẻ kỳ quan. Nội dung 6 thẻ được kết xuất từ mảng đối tượng trong JavaScript (`js/script.js`), mỗi thẻ gồm ảnh, tên kỳ quan đánh số 1–6 và mô tả ngắn: Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long, Động Phong Nha.

## Demo (Ảnh chụp giao diện)

![Giao diện Bài 14 - 6 kỳ quan thiên nhiên Việt Nam](preview.png)

## Structure (Cấu trúc)

```text
ex14/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
├── .gitignore
├── package.json
├── preview.png
└── README.md
```

## Techniques (Kỹ thuật chính)

- **Dải tiêu đề** (`<header>`): nền `#2E7D32`, chữ tiêu đề `#FFEB3B`, `text-align: center; padding: 18px;`.
- **Đoạn dẫn nhập** (`<p class="dannhap">`): chữ `#1b5e20`, `border-bottom: 1px solid #e0e6df`, `font-style: italic`, `padding: 14px 24px`.
- **Lưới 6 kỳ quan** (`<div class="luoiky-quan">`): `display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; padding: 20px 24px;`.
- **Thẻ kỳ quan** (`<article class="the">`, tạo bởi JS): viền `1px solid #e0e6df`, bo góc `8px`, nền trắng, `overflow: hidden`.
- **Ảnh** trong mỗi thẻ (`.wonder-figure img`): `width: 100%; height: 150px; object-fit: cover;` và `border-bottom: 3px solid #2E7D32;`.
- **Render bằng JavaScript**: mảng `wonders` (6 đối tượng `{ name, image, width, height, description }`) được duyệt bằng `forEach`, hàm `createWonderCard()` tạo `article.the` rồi gắn vào `.luoiky-quan`.
- **Design tokens (CSS variables)**: màu sắc khai báo trong `:root` và dùng nhất quán qua `var(--green)`, `var(--yellow)`, `var(--green-dark)`, `var(--border)`, `var(--white)`...
- **Tương tác/UX**: thẻ `.the` có hiệu ứng hover (`box-shadow`, `transform`); lưới có `role="list"` và mỗi thẻ có `role="listitem"`; 3 ảnh đầu `loading="eager"`, 3 ảnh sau `loading="lazy"`, có `width/height/decoding`, `alt` mô tả ảnh.
- **Responsive**: `@media (max-width: 900px)` chuyển lưới 2 cột; `@media (max-width: 600px)` chuyển 1 cột và giảm padding.
- **Dark mode**: hỗ trợ `@media (prefers-color-scheme: dark)` bằng cách ghi đè biến CSS.
- **Script**: nạp `js/script.js` với thuộc tính `defer`.
- **Footer**: hiển thị tên và MSSV `Đặng Phương Trang · MSSV 2551261090 · 2026`.

## Đối chiếu với yêu cầu

| Yêu cầu | Hiện thực trong bài |
| --- | --- |
| Dải tiêu đề `<header>`: nền `#2E7D32`, chữ `#FFEB3B`, `text-align:center; padding:18px` | `header` dùng `background-color: var(--green)` (`#2E7D32`), `header h1` dùng `color: var(--yellow)` (`#FFEB3B`), `text-align:center; padding:18px` |
| Đoạn dẫn nhập `<p class="dannhap">`: chữ `#1b5e20`, viền dưới `#e0e6df`, `font-style:italic; padding:14px 24px` | `<p class="dannhap">` + `.dannhap` dùng biến `--green-dark`/`--border` với giá trị tương ứng |
| Lưới 6 kỳ quan `<div class="luoiky-quan">`: 3 cột `repeat(3, 1fr)`, `gap: 18px`, `padding: 20px 24px` | `<div class="luoiky-quan" role="list">` + rule `.luoiky-quan` |
| Mỗi thẻ kỳ quan `<article class="the">`: viền `1px solid #e0e6df`, bo góc `8px` | JS tạo `article.className = "the"`; rule `.the` dùng `var(--border)` |
| Ảnh có `border-bottom: 3px solid #2E7D32` | `.wonder-figure img { border-bottom: 3px solid var(--green); }` |

## Usage (Cách chạy)

Mở trực tiếp file `index.html` bằng trình duyệt hiện đại (Chrome, Edge, Firefox).

Hoặc chạy local server:

```bash
git clone <repo-url>
cd cse122-2551261090/ex14
python -m http.server 8000
```

Sau đó mở `http://localhost:8000`.

## Author / Contact (Tác giả / Liên hệ)

- **Full name**: Đặng Phương Trang
- **Student ID**: 2551261090
- **Email**: 146441701+Chan082@users.noreply.github.com
- **GitHub**: [@Chan082](https://github.com/Chan082)
- **Course**: CSE122 - Lập trình Web
