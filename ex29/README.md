# Bài 29: Bảng dữ liệu sinh viên &amp; Phân trang

## Description (Mô tả)

Trang **Bảng kết quả học tập** xây dựng bằng **Bootstrap 6 (6.0.0-alpha.2)**: bảng dữ liệu sinh viên có sọc/hover, huy hiệu học kỳ và trạng thái, kèm thanh phân trang chuyển trang tương tác.

## Demo (Ảnh chụp giao diện)

![Giao diện Bài 29 - Bảng kết quả học tập](preview.png)

## Structure (Cấu trúc)

```text
ex29/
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

- Nạp Bootstrap 6 CDN: CSS trong `<head>`, JS bundle dạng `type="module"` (có `defer`).
- Khung trang: `body.bg-1` > `main.container` > `.card.shadow-sm` > `.card-body.p-7`.
- Tiêu đề & huy hiệu: `.d-flex.justify-content-between.align-items-center.mb-5`, `h4.fw-bold.mb-0` và `span.badge.badge-lg.theme-primary`.
- Bảng đáp ứng: `.table-responsive` > `table.table.table-striped.table-hover.align-middle`, `<thead data-bs-theme="dark">` với 6 cột `th[scope="col"]`, `<tbody>` gồm 5 sinh viên.
- Huy hiệu trạng thái: `.badge.theme-success` (“Đạt”) và `.badge.theme-warning` (“Thi lại”).
- Phân trang: `nav[aria-label]` > `ul.pagination.justify-content-center.mb-0`, gồm Trước (`.disabled`), 1 (`.active`, `aria-current="page"`), 2, 3, Sau.
- `js/script.js` (ES module): bấm trang 1/2/3 chuyển lớp `.active` và `aria-current="page"` sang trang tương ứng.
- `css/style.css`: biến `:root` đặt tên tiếng Anh, responsive `@media (max-width: 576px)`, trạng thái hover/focus và `@media (prefers-color-scheme: dark)`.

## Ví dụ mã nhanh

```html
<div class="table-responsive">
  <table class="table table-striped table-hover align-middle">
    <thead data-bs-theme="dark">
      <tr>
        <th scope="col">#</th>
        <th scope="col">Mã SV</th>
        <th scope="col">Họ và tên</th>
        <th scope="col">Lớp</th>
        <th scope="col">Điểm TB</th>
        <th scope="col">Trạng thái</th>
      </tr>
    </thead>
  </table>
</div>
```

```bash
npx serve ex29
```

## Installation (Cài đặt)

Cần kết nối Internet để tải Bootstrap 6 CDN.

```bash
npx serve ex29
```

## Usage (Cách chạy)

Mở trực tiếp file `index.html` bằng trình duyệt hiện đại (Chrome/Edge/Firefox).
- Bấm vào trang 1, 2, 3 để chuyển trạng thái `.active` của phân trang.
- Trên màn hình nhỏ, bảng có thanh cuộn ngang nhờ `.table-responsive`.

## Author / Contact (Tác giả / Liên hệ)

- **Full name**: Đặng Phương Trang
- **Student ID**: 2551261090
- **Email**: 146441701+Chan082@users.noreply.github.com
- **GitHub**: [@Chan082](https://github.com/Chan082)
- **Course**: CSE122 - Lập trình Web
