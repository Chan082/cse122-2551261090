# Bài 11 - Thư viện ảnh danh thắng Việt Nam (figure / figcaption)

## Description (Mô tả)

Thư viện ảnh gồm 6 danh thắng Việt Nam: Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long và Động Phong Nha. Mỗi ảnh nằm trong một thẻ `figure` có chú thích `figcaption`, bố cục 3 cột × 2 hàng trên nền tối.

## Demo (Ảnh chụp giao diện)

![Giao diện Bài 11](preview.png)

## Structure (Cấu trúc)

```text
ex11/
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

- HTML ngữ nghĩa với `figure` và `figcaption`.
- CSS Grid `repeat(3, 1fr)`, khoảng cách 18px.
- Ảnh cao cố định `170px`, `object-fit: cover` để không méo hình.
- Nền tối `#0F172A`, thẻ ảnh `#1E293B`, chữ `#E2E8F0`.
- Hiệu ứng phóng to nhẹ khi rê chuột; responsive xuống 2 cột rồi 1 cột.

## Usage (Cách chạy)

Mở file `index.html` bằng trình duyệt hiện đại. Không cần cài thêm thư viện.
