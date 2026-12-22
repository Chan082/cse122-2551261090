# Bài 27 - Danh lam thắng cảnh

## Description (Mô tả)

Trang **Danh lam thắng cảnh** xây dựng bằng **Bootstrap 6 (6.0.0-alpha.2)**, kết hợp Card, Dialog (`<dialog>`) và Accordion (`<details>`). Bấm nút **Chi tiết** trên mỗi card để mở hộp thoại với tiêu đề/lịch trình tương ứng; khối Câu hỏi thường gặp dùng `<details name="ac">` để tự đóng mục còn lại không cần JS.

## Demo (Ảnh chụp giao diện)

![Giao diện Bài 27 - Danh lam thắng cảnh](preview.png)

## Structure (Cấu trúc)

```text
ex27/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── 2-son-doong.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
├── .gitignore
├── package.json
├── preview.png
└── README.md
```

## Techniques (Kỹ thuật chính)

- Nạp Bootstrap 6 CDN: CSS trong `<head>`, JS bundle dạng `type="module"`.
- HTML ngữ nghĩa: `main.container > header + section[aria-labelledby] + section[aria-labelledby]`; card dùng `<article>`, dialog có `aria-labelledby="mdTitle"`.
- Lưới card: `.row.g-7`, cột `sm:col-6 lg:col-4`, card `.card.h-100.shadow-sm`.
- Ảnh có `width="800" height="450"` để tránh nhảy bố cục; `.card-img-top` cao `175px`, `object-fit: cover` (khai báo qua biến `--chieu-cao-anh`).
- Nút **Chi tiết** (`btn-solid theme-danger mt-auto w-100`) dùng `data-bs-toggle="dialog"` / `data-bs-target="#md"` cùng `data-title`, `data-info`.
- Dialog `<dialog class="dialog" id="md">` gồm `.dialog-header` (`h5.dialog-title#mdTitle`, `.btn-close`), `.dialog-body#mdBody`, `.dialog-footer` (`btn-solid theme-secondary` với `data-bs-dismiss="dialog"`).
- JS ES6+ tự viết trong `<script type="module">`: các hàm tái sử dụng `layPhanTu()`, `layThongTinDiaDanh()` và `capNhatDialog()` lắng nghe `show.bs.dialog`, đọc `event.relatedTarget` để cập nhật tiêu đề/nội dung.
- Accordion `.accordion.theme-primary.mt-7.shadow-sm#ac`: 2 `<details class="accordion-item" name="ac">`, mục đầu `open`, mỗi mục có `summary.accordion-header` + `svg.accordion-icon` và `.accordion-body`.
- `css/style.css` có `:root` (màu/chiều cao/khoảng cách), hover/focus tùy biến, `@media (max-width: 576px)` (giữ nguyên chiều cao ảnh 175px, chỉ chỉnh khoảng cách) và `@media (prefers-color-scheme: dark)`.

## Ví dụ mã nhanh

```html
<button type="button" class="btn-solid theme-danger mt-auto w-100"
        data-bs-toggle="dialog" data-bs-target="#md"
        data-title="Động Phong Nha"
        data-info="Giá tham khảo 2.500.000đ - 3.500.000đ/người.">
  Chi tiết
</button>
```

```css
:root {
  --chieu-cao-anh: 175px;
}
.card-img-top {
  height: var(--chieu-cao-anh);
  object-fit: cover;
}
```

## Installation (Cài đặt)

Cần kết nối Internet để tải Bootstrap 6 CDN.

```bash
npx serve ex27
```

## Usage (Cách chạy)

Mở trực tiếp file `index.html` bằng trình duyệt hiện đại (Chrome/Edge/Firefox).
- Bấm **Chi tiết** để mở dialog và xem thông tin theo địa danh.
- Bấm mục accordion để xem/đóng; mục cùng `name="ac"` tự đóng mục kia.

## Đối chiếu yêu cầu

| Yêu cầu | Trạng thái |
| --- | --- |
| Bootstrap 6 CDN, JS `type="module"` | Đạt |
| Tiêu đề `h2.text-center.fg-danger` “Danh lam thắng cảnh” | Đạt |
| 3 card `sm:col-6 lg:col-4`, `h-100 shadow-sm` | Đạt |
| Ảnh đúng tên, có `width/height`, `card-img-top` 175px cover | Đạt |
| Nút Chi tiết mở `#md` dialog, có `data-title/data-info` | Đạt |
| Accordion `<details name="ac">`, mục 1 `open`, `svg.accordion-icon` | Đạt |
| Dialog `<dialog>` + nút đóng `data-bs-dismiss="dialog"` | Đạt |
| JS module cập nhật dialog qua `show.bs.dialog` + `relatedTarget` | Đạt |
| CSS `:root`, `@media` riêng, hover/focus | Đạt |
| HTML ngữ nghĩa `main/header/section/article` | Đạt |

## Author / Contact (Tác giả / Liên hệ)

- **Full name**: Đặng Phương Trang
- **Student ID**: 2551261090
- **Email**: 146441701+Chan082@users.noreply.github.com
- **GitHub**: [@Chan082](https://github.com/Chan082)
- **Course**: CSE122 - Lập trình Web
