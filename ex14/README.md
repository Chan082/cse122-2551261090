# Bài 14 - 6 kỳ quan thiên nhiên Việt Nam

## Description (Mô tả)

Trang giới thiệu **6 kỳ quan thiên nhiên Việt Nam** dưới dạng lưới 3 cột. Mỗi thẻ gồm ảnh, tiêu đề đánh số 1–6 và mô tả ngắn: Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long và Động Phong Nha.

## Demo (Ảnh chụp giao diện)

![Giao diện Bài 14 - 6 kỳ quan thiên nhiên Việt Nam](preview.png)

## Structure (Cấu trúc)

```text
ex14/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
├── preview.png
└── README.md
```

## Techniques (Kỹ thuật chính)

- `header` nền xanh lá `#2E7D32`, tiêu đề vàng `#FFEB3B`, căn giữa.
- Đoạn dẫn nhập in nghiêng, màu `#1b5e20`, có đường kẻ dưới.
- `CSS Grid` với `grid-template-columns: repeat(3, 1fr)` và `gap: 18px`.
- Thẻ `article` viền xanh, bo góc 8px; ảnh `height: 150px; object-fit: cover`.
- Responsive: 2 cột ở màn hình vừa, 1 cột ở điện thoại.

## Usage (Cách chạy)

Mở file `index.html` bằng trình duyệt hiện đại. Ảnh nằm trong thư mục `images/`, không cần cài thêm thư viện.
