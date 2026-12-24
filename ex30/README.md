# Bài 30 - Bảng điều khiển quản trị (Admin Dashboard)

## Description (Mô tả)

Trang **Bảng điều khiển quản trị — CSE.TLU Admin** xây dựng bằng **Bootstrap 6 (6.0.0-alpha.2)**: bố cục toàn màn hình gồm sidebar menu, 4 thẻ KPI (progress) và danh sách tiến độ theo chương.

## Demo (Ảnh chụp giao diện)

![Giao diện Bài 30 - Admin Dashboard](preview.png)

## Structure (Cấu trúc)

```text
ex30/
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

- Nạp Bootstrap 6 CDN: CSS trong `<head>`, JS bundle dạng `type="module"`.
- Khung toàn màn hình: `.container-fluid.px-0 > .row.g-0.min-vh-100` (không khe hở, cao tối thiểu 100vh).
- Sidebar trái: `aside.sidebar.bg-inverse.fg-white.p-5` (rộng `230px` trong `style.css`), tiêu đề `h5.fw-bold.border-bottom.pb-3`, menu `ul.nav.flex-column.gap-1.mt-5`.
- Mục menu: `a.nav-link.w-100.justify-content-start`; mục đang chọn có `.active.bg-primary.fg-white.rounded` và `aria-current="page"`, mục còn lại dùng `.fg-white.fg-opacity-50`.
- Nội dung chính `main.col.p-7`: thanh tiêu đề `.d-flex.justify-content-between.align-items-center.mb-7` với `h3` và nút `button.btn-solid.theme-primary.btn-sm`.
- 4 thẻ KPI: `.row.g-5.mb-7`, mỗi cột `.md:col-3` chứa `.card.shadow-sm.border-0.h-100`; mỗi thẻ có nhãn `.fg-3.text-sm`, giá trị `h3.fw-bold.fg-*.mb-0` và `.progress` (`role="progressbar"`, `aria-valuenow/min/max`) với `.progress-bar.theme-*` đặt `width`.
- Khối tiến độ: `.card.shadow-sm.border-0` gồm `.card-header.bg-white.fw-bold` và `ul.list-group.list-group-flush` với 4 `li.list-group-item.d-flex.justify-content-between.align-items-center` + `span.badge.theme-*`.
- `css/style.css`: biến `:root` (tên tiếng Anh), `.sidebar { width: 230px; }`, `.progress { --bs-progress-height: 6px; }`, hover/focus-visible, `@media (max-width: 767.98px)`, `@media (prefers-color-scheme: dark)`.
- `js/script.js` (ES module): xử lý chuyển trạng thái active cho menu sidebar và ngăn cuộn trang khi bấm liên kết `#`.

## Ví dụ mã nhanh

```html
<div class="row g-5 mb-7">
  <div class="md:col-3">
    <div class="card shadow-sm border-0 h-100">
      <div class="card-body">
        <div class="fg-3 text-sm">Sinh viên</div>
        <h3 class="fw-bold fg-primary mb-0">128</h3>
        <div class="progress mt-3" role="progressbar" aria-label="Tỉ lệ sinh viên" aria-valuenow="80" aria-valuemin="0" aria-valuemax="100">
          <div class="progress-bar theme-primary" style="width: 80%"></div>
        </div>
      </div>
    </div>
  </div>
</div>
```

```bash
npx serve ex30
```

## Installation (Cài đặt)

Cần kết nối Internet để tải Bootstrap 6 CDN.

```bash
npx serve ex30
```

## Usage (Cách chạy)

Mở trực tiếp file `index.html` bằng trình duyệt hiện đại (Chrome/Edge/Firefox).
- Menu sidebar đánh dấu mục đang chọn.
- Dưới 768px, sidebar và nội dung xếp dọc để hiển thị đầy đủ.

## Author / Contact (Tác giả / Liên hệ)

- **Full name**: Đặng Phương Trang
- **Student ID**: 2551261090
- **Email**: 146441701+Chan082@users.noreply.github.com
- **GitHub**: [@Chan082](https://github.com/Chan082)
- **Course**: CSE122 - Lập trình Web
