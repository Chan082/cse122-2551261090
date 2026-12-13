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
├── preview.png
└── README.md
```

## Techniques (Kỹ thuật chính)

- Tiêu đề `<h1>Bông điên điển<span>Món ngon mùa nước nổi</span></h1>`: cả hai dòng màu cam `#E65100`; `h1` cỡ `30px` đậm, `h1 span` là khối riêng (`display: block`) cỡ `0.6em`, nét thường (`font-weight: 400`).
- Khung bài báo `div.cotbai` dùng `display: grid; grid-template-columns: 2fr 1fr; gap: 24px` — cột trái chiếm 2 phần, cột phải 1 phần.
- Chữ cái đầu rơi (`drop cap`) chỉ áp dụng cho đoạn văn đầu tiên nhờ `.cot-bai p:first-of-type::first-letter`: cỡ `3rem`, màu `#E65100`, `float: left`. Đoạn thứ hai giữ chữ thường.
- Ảnh `images/Diendien.jpg` nằm trong cột phải, rộng 100% cột, `border-radius: 8px`.
- Hộp phụ `<aside>`: viền `2px solid #2E7D32`, nền `#f4fbf4`; tiêu đề `<h2>` xanh `#2E7D32`, in nghiêng.
- Danh sách `<ul>` gồm 7 mục chia hai cột bằng `columns: 2` kết hợp `column-gap: 24px`; mỗi `li` đặt `break-inside: avoid` để không bị cắt dòng.
- Nền trang trắng, bài báo giới hạn `760px` và căn giữa; responsive: dưới `640px` chuyển lưới về một cột và danh sách về một cột.

## Usage (Cách chạy)

Mở file `index.html` bằng trình duyệt hiện đại. Không cần cài thêm thư viện.

## Author / Contact (Tác giả / Liên hệ)

- **Full name**: Đặng Phương Trang
- **Student ID**: 2551261090
- **Email**: 146441701+Chan082@users.noreply.github.com
- **GitHub**: [@Chan082](https://github.com/Chan082)
- **Course**: CSE122 - Lập trình Web
