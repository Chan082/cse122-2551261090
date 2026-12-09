# Bài 06 - Bảng danh sách Các món ngon Hà Nội

## Description (Mô tả)

Trang trình bày danh sách 8 món ngon Hà Nội dưới dạng bảng gồm cột STT và Tên món ăn, kèm hình bát đựng món ăn đặt bên trái.

## Demo (Ảnh chụp giao diện)

![Giao diện Bài 06](preview.png)

## Structure (Cấu trúc)

```text
ex06/
├── index.html
├── css/
│   └── style.css
├── images/
│   └── Bat.gif
├── preview.png
└── README.md
```

## Techniques (Kỹ thuật chính)

- Bảng dữ liệu ngữ nghĩa với `caption`, `thead`, `tbody`, `th scope="col"`.
- Kẻ sọc xen kẽ (zebra striping) cho các dòng.
- Bố cục ảnh + bảng bằng CSS Grid: ảnh 220px đặt bên trái, bảng chiếm phần còn lại.
- Responsive: bảng và ảnh xếp dọc trên màn hình nhỏ.

## Usage (Cách chạy)

Mở file `index.html` bằng trình duyệt hiện đại. Không cần cài thêm thư viện.
