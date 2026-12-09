# Bài 03 - Giới thiệu Di sản Vịnh Hạ Long

## Description (Mô tả)

Bài viết giới thiệu Vịnh Hạ Long (Quảng Ninh) – Di sản thiên nhiên thế giới với gần 2.000 đảo đá vôi. Trang gồm tiêu đề, đoạn sa pô, ảnh minh họa và nội dung chi tiết về du thuyền, chèo kayak, hang Sửng Sốt, đảo Titop.

## Demo (Ảnh chụp giao diện)

![Giao diện Bài 03](preview.png)

## Structure (Cấu trúc)

```text
ex03/
├── index.html
├── css/
│   └── style.css
├── images/
│   └── vinh-ha-long.jpg
├── preview.png
└── README.md
```

## Techniques (Kỹ thuật chính)

- Chữ cái đầu đoạn mở đầu được phóng to (drop cap) bằng `::first-letter`.
- Ảnh `float: right` bên cạnh nội dung, có `width`/`height` chống nhảy bố cục.
- Biến CSS trong `:root`, `box-sizing: border-box`.
- Responsive: `@media (max-width: 600px)` cho ảnh `width: 100%`, bỏ `float`, giảm drop cap và padding.
- Thẻ ngữ nghĩa `main`, `article`, `header`.

## Usage (Cách chạy)

Mở file `index.html` bằng trình duyệt hiện đại. Không cần cài thêm thư viện.
