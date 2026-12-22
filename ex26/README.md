# Bài 26 - Đăng ký Câu lạc bộ Lập trình Web

## Description (Mô tả)

Biểu mẫu **Đăng ký Câu lạc bộ Lập trình Web** được xây dựng bằng **Bootstrap 6 (6.0.0-alpha.2)** qua CDN. Trang gồm thẻ card căn giữa với tiêu đề xanh lá, form lưới 2 cột (từ `md`), các trường nhập/chọn/radio/checkbox/textarea và hộp thông báo kết quả hiển thị sau khi đăng ký hợp lệ.

## Demo (Ảnh chụp giao diện)

![Giao diện Bài 26 - Đăng ký Câu lạc bộ Lập trình Web](preview.png)

## Structure (Cấu trúc)

```text
ex26/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── .gitignore
├── package.json
├── preview.png
└── README.md
```

## Techniques (Kỹ thuật chính)

- Nạp Bootstrap 6 CDN: CSS trong `<head>`, JS bundle dạng module (`type="module"`), sau đó nạp `js/script.js`.
- Bố cục: `<body class="bg-1 py-7">`, card `.club-card.shadow-sm.mx-auto` (CSS giới hạn `max-width: 720px`).
- Header card: `.card-header.bg-success.fg-contrast-success.fw-bold.fs-lg`.
- Form: `<form id="frmClb" class="row g-5" data-bs-validate>`.
  - Hàng 1: Họ và tên (`#hoTen`) và Mã sinh viên (`#maSv`) — `.md:col-6.form-field`, `input.form-control`, `required`.
  - Hàng 2: Email (`type="email"`, `#email`) và Lớp (`select#lop.form-control`) — 64KTPM1, 64KTPM2, 64CNTT1, 64HTTT1.
  - Hàng 3: Kỹ năng yêu thích (`.col-12.form-group`) gồm 3 radio `.radio` (`name="kn"`): HTML5 / CSS3 (checked), JavaScript, Bootstrap 6, xếp ngang bằng `.d-flex.flex-wrap.gap-7`.
  - Hàng 4: Mục tiêu tham gia (`textarea#mucTieu.form-control`, 3 dòng).
  - Hàng 5: checkbox `.check` cam kết (`checked`, `required`).
  - Hàng 6: nút `Nhập lại` (`type="reset"`, `btn-solid theme-secondary`) và `Đăng ký ngay` (`type="submit"`, `btn-solid theme-success`).
- Thông báo: `#ketQua.alert.theme-success.mt-5.mb-0.d-none` (ẩn sẵn), có `aria-live="polite"`.
- JavaScript ES6+ (`js/script.js`): `preventDefault()`, `checkValidity()` + `reportValidity()`, khi hợp lệ hiện thông báo `Đăng ký thành công: Họ tên (Mã SV - Lớp) | Kỹ năng: ...`; khi reset thì ẩn thông báo.
- CSS riêng (`css/style.css`): `:root` biến màu/khoảng cách, `:focus-visible` rõ ràng, hover nhẹ cho nút, `@media (max-width: 576px)` tinh chỉnh mobile.

## Installation (Cài đặt)

Cần kết nối Internet để tải Bootstrap 6 CDN. Không cần cài thư viện local.

Tùy chọn chạy static server (cần Node.js):

```bash
npx serve .
```

## Usage (Cách chạy)

Mở trực tiếp file `index.html` bằng trình duyệt hiện đại (Chrome/Edge/Firefox).

Kiểm tra nhanh:
1. Bấm **Đăng ký ngay** khi bỏ trống trường bắt buộc để thấy kiểm tra hợp lệ.
2. Nhập đầy đủ thông tin rồi bấm **Đăng ký ngay** để thấy hộp thông báo xanh.
3. Bấm **Nhập lại** để xóa form và ẩn thông báo.

## Đối chiếu yêu cầu

| Yêu cầu | Trạng thái |
| --- | --- |
| Cấu trúc `index.html`, `css/style.css`, `js/script.js` | Đạt |
| Bootstrap 6 CDN, JS `type="module"` | Đạt |
| Card `club-card` căn giữa, header xanh lá, body `p-7` | Đạt |
| Form `row g-5` + `data-bs-validate`, lưới `md:col-6`/`col-12` | Đạt |
| Đủ các trường Họ tên, Mã SV, Email, Lớp, kỹ năng, mục tiêu, cam kết | Đạt |
| 2 nút Nhập lại / Đăng ký ngay đúng class | Đạt |
| `#ketQua` alert ẩn sẵn, hiện khi submit hợp lệ, ẩn khi reset | Đạt |
| JS có `preventDefault()`, `checkValidity()`, xử lý DOM | Đạt |

## Author / Contact (Tác giả / Liên hệ)

- **Full name**: Đặng Phương Trang
- **Student ID**: 2551261090
- **Email**: 146441701+Chan082@users.noreply.github.com
- **GitHub**: [@Chan082](https://github.com/Chan082)
- **Course**: CSE122 - Lập trình Web
