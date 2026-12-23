# Bài 28 - Khám phá điểm đến (Carousel & Tabs)

## Description (Mô tả)

Trang **Khám phá điểm đến** xây dựng bằng **Bootstrap 6 (6.0.0-alpha.2)**, kết hợp Carousel (trình chiếu ảnh, CSS scroll-snap) và Nav Pills / Tab Content. Người dùng có thể chuyển slide bằng nút Trước/Tiếp hoặc chỉ mục, và xem thông tin hành trình qua 3 tab.

## Demo (Ảnh chụp giao diện)

![Giao diện Bài 28 - Khám phá điểm đến](preview.png)

## Structure (Cấu trúc)

```text
ex28/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   └── 3-thac-ban-gioc.jpg
├── .gitignore
├── package.json
├── preview.png
└── README.md
```

## Techniques (Kỹ thuật chính)

- Nạp Bootstrap 6 CDN: CSS trong `<head>`, JS bundle dạng `type="module"`.
- HTML ngữ nghĩa: `main.container > header + section` (carousel) + `section` (tabs), có `aria-label`/`role="tablist"`.
- Carousel `#trinh.carousel.carousel-overlay.slide` có `data-bs-autoplay="true"`, bo góc/đổ bóng (`rounded overflow-hidden shadow`).
- 3 slide `.carousel-item.position-relative` (slide đầu `.active`), ảnh `.d-block.w-100` cao `360px` (`object-fit: cover`, có `width`/`height`).
- Chú thích tự dựng bằng utility: `position-absolute bottom-0 start-50 translate-middle-x mb-12 bg-black bg-opacity-50 fg-white text-center rounded px-7 py-3`.
- Điều khiển `.carousel-overlay-controls`: nút prev/next `btn-icon btn-subtle theme-secondary` với `data-bs-target="#trinh"` + `data-bs-slide`, icon `carousel-icon-prev/next`, chữ ẩn `visually-hidden`; chỉ mục `.carousel-indicators` 3 nút `data-bs-slide-to="0|1|2"`.
- Nav Pills: `div.d-flex.justify-content-center.mt-9` bọc `ul.nav.nav-pills`; 3 `button.nav-link` dùng `data-bs-toggle="tab"` + `data-bs-target` tới `#t1/#t2/#t3`.
- Tab content: `.tab-content.bg-body.border.p-7.mt-5.rounded.shadow-sm` chứa 3 `.tab-pane` ( `#t1` có `.show.active`, không dùng `.fade`).
- `css/style.css`: `:root` biến màu/chiều cao, `max-width: 900px` cho `.container`, hover/focus-visible cho nav/điều khiển, `@media (max-width: 768px)`, `@media (max-width: 576px)`, `@media (prefers-color-scheme: dark)`.

## Ví dụ mã nhanh

```html
<div id="trinh" class="carousel carousel-overlay slide rounded overflow-hidden shadow" data-bs-autoplay="true">
  <div class="carousel-inner">
    <div class="carousel-item position-relative active">
      <img src="images/1-vinh-ha-long.jpg" class="d-block w-100" alt="Vịnh Hạ Long" width="1600" height="900">
      <div class="position-absolute bottom-0 start-50 translate-middle-x mb-12 bg-black bg-opacity-50 fg-white text-center rounded px-7 py-3">
        <h5>Vịnh Hạ Long</h5>
        <p class="mb-0">Kỳ quan thiên nhiên thế giới</p>
      </div>
    </div>
  </div>
</div>
```

```bash
npx serve ex28
```

## Installation (Cài đặt)

Cần kết nối Internet để tải Bootstrap 6 CDN.

```bash
npx serve ex28
```

## Usage (Cách chạy)

Mở trực tiếp `index.html` bằng trình duyệt hiện đại (Chrome/Edge/Firefox).
- Bấm nút Trước/Tiếp hoặc chỉ mục để chuyển slide.
- Bấm tab Giới thiệu / Lịch trình / Chi phí để xem nội dung tương ứng.

## Browser support

- Cần trình duyệt hiện đại hỗ trợ `<dialog>`/`<details name>`/CSS scroll-snap và ES module (Chrome/Edge/Firefox phiên bản mới).

## Author / Contact (Tác giả / Liên hệ)

- **Full name**: Đặng Phương Trang
- **Student ID**: 2551261090
- **Email**: 146441701+Chan082@users.noreply.github.com
- **GitHub**: [@Chan082](https://github.com/Chan082)
- **Course**: CSE122 - Lập trình Web
