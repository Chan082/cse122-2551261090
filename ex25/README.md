# Bài 25 - CSE.TLU Travel (Bootstrap 6)

## Description (Mô tả)

Trang chủ giới thiệu điểm đến du lịch **CSE.TLU Travel** xây dựng bằng **Bootstrap 6 (6.0.0-alpha.2)** qua CDN. Giao diện gồm Navbar (drawer trên màn hình hẹp), khối Hero, lưới 3 thẻ địa danh 12 cột và footer đen.

## Demo (Ảnh chụp giao diện)

![Giao diện Bài 25 - CSE.TLU Travel](preview.jpeg)

## Structure (Cấu trúc)

```text
ex25/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 3-thac-ban-gioc.jpg
│   └── 4-fansipan.jpg
├── preview.jpeg
└── README.md
```

## Techniques (Kỹ thuật chính)

- Nạp Bootstrap 6 CDN: CSS trong `<head>`, JS dạng module (`type="module"`) trước `</body>`.
- Thân trang: `<body class="bg-1">`.
- Navbar: `navbar lg:navbar-expand bg-primary` + `data-bs-theme="dark"`; nút `.btn-icon.navbar-toggler` mở `dialog.drawer.drawer-end#menu` (`data-bs-toggle="drawer"` / `data-bs-dismiss="drawer"`); menu `ul.nav.navbar-nav.ms-auto`.
- Hero: `.container.py-7` chứa khối `.p-7.mb-7.bg-white.rounded-5.shadow-sm`, tiêu đề `h1.fs-3xl.fw-bold`, mô tả `p.fg-3.mb-0`.
- Lưới 12 cột: `.row.g-7` + `.md:col-4` (3 cột từ `md`, xếp chồng trên màn hình nhỏ). Mỗi thẻ `.card.h-100.shadow-sm` có ảnh `.card-img-top`, `.card-body`, nút `a.btn-outline.theme-primary.btn-sm.align-self-start`.
- `css/style.css`: `.card-img-top { height: 180px; object-fit: cover; }`.
- Footer: `.bg-black.fg-white.text-center.py-5.mt-7`.

## Installation (Cài đặt)

Cần kết nối Internet để tải Bootstrap 6 CDN. Không cần cài thư viện local.

## Usage (Cách chạy)

Mở trực tiếp `index.html` bằng trình duyệt hiện đại. Kéo hẹp dưới 1024px để kiểm tra nút hamburger/drawer.

## Đối chiếu yêu cầu

| Yêu cầu | Trạng thái |
| --- | --- |
| Bootstrap 6 CDN, JS `type="module"` | Đạt |
| Navbar `lg:navbar-expand` + drawer | Đạt |
| Hero `p-7 mb-7 bg-white rounded-5 shadow-sm` | Đạt |
| Grid `row g-7` + `md:col-4`, 3 card `h-100` | Đạt |
| Ảnh đúng tên, `card-img-top` 180px cover | Đạt |
| Footer `bg-black fg-white text-center py-5 mt-7` | Đạt |

## Author / Contact (Tác giả / Liên hệ)

- **Full name**: Đặng Phương Trang
- **Student ID**: 2551261090
- **Email**: 146441701+Chan082@users.noreply.github.com
- **GitHub**: [@Chan082](https://github.com/Chan082)
- **Course**: CSE122 - Lập trình Web
