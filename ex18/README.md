# Bài 18 - Bông điên điển

## Description (Mô tả)

Trang bài viết ẩm thực **“Bông điên điển – Món ngon mùa nước nổi”** gồm tiêu đề hai dòng màu cam đậm, phần nội dung chia hai cột theo tỉ lệ `2fr : 1fr` (bài viết bên trái, ảnh minh hoạ bên phải) và hộp phụ **“Hương vị miền Nam”** liệt kê 7 đặc sản Nam Bộ chia thành hai cột.

## Demo (Ảnh chụp giao diện)

![Giao diện Bài 18 - Bông điên điển](preview.png)

## Structure (Cấu trúc)

```text
ex18/
├── index.html
├── css/
│   └── style.css
├── images/
│   └── Diendien.jpg
├── package.json
├── preview.png
└── README.md
```

## Techniques (Kỹ thuật chính)

- HTML ngữ nghĩa: `main > article > header + div.cot-bai + aside`.
- Tiêu đề `<h1>Bông điên điển<span>Món ngon mùa nước nổi</span></h1>`: màu cam `#E65100`; `h1` cỡ `30px` đậm, `h1 span` là khối riêng (`display: block`) cỡ `0.6em`, nét thường.
- Khung bài `div.cot-bai` dùng `display: grid; grid-template-columns: 2fr 1fr; gap: 24px`.
- Drop cap chỉ áp dụng cho đoạn đầu nhờ `.cot-bai p:first-of-type::first-letter`: cỡ `3rem`, màu `#E65100`, `float: left`. Đoạn thứ hai giữ chữ thường.
- Ảnh `images/Diendien.jpg` trong cột phải, `border-radius: 8px`, có `alt="Bông điên điển"` để hiện chữ thay thế khi ảnh không tải được.
- Hộp phụ `<aside>`: viền `2px solid #2E7D32`, nền `#f4fbf4`; tiêu đề `<h2>` xanh `#2E7D32`, in nghiêng.
- Danh sách `<ul>` gồm 7 mục chia hai cột bằng `columns: 2` + `column-gap: 24px`; `li` có `break-inside: avoid`.
- Responsive dưới `640px`; dark mode với `prefers-color-scheme: dark`.

## Installation (Cài đặt)

Không cần cài đặt thư viện. Chỉ cần trình duyệt hiện đại.

Tùy chọn (cần Node.js): `npx serve .`

## Usage (Cách chạy)

Mở trực tiếp file `index.html` bằng trình duyệt hiện đại.

## Đối chiếu với yêu cầu

| Yêu cầu | Trạng thái |
| --- | --- |
| `h1` 2 dòng, cam `#E65100`, 30px; `span` block, `0.6em`, font-weight 400 | Đạt |
| `.cotbai`/`.cot-bai` grid `2fr 1fr`, gap `24px` | Đạt |
| Drop cap chỉ đoạn đầu (`:first-of-type::first-letter`), `3rem`, `#E65100` | Đạt |
| Ảnh `images/Diendien.jpg` bo góc `8px` | Đạt |
| Aside viền `#2E7D32` 2px, nền `#f4fbf4`, h2 xanh in nghiêng | Đạt |
| 7 đặc sản chia 2 cột bằng `columns: 2` | Đạt |
| Cấu trúc `ex18/index.html`, `css/style.css`, `images/` | Đạt |

## Author / Contact (Tác giả / Liên hệ)

- **Full name**: Đặng Phương Trang
- **Student ID**: 2551261090
- **Email**: 146441701+Chan082@users.noreply.github.com
- **GitHub**: [@Chan082](https://github.com/Chan082)
- **Course**: CSE122 - Lập trình Web
