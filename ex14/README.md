# Bài 14 - 6 kỳ quan thiên nhiên Việt Nam

## Description (Mô tả)

Trang giới thiệu **6 kỳ quan thiên nhiên Việt Nam** dưới dạng lưới 3 cột. Toàn bộ thẻ được kết xuất từ một mảng đối tượng trong JavaScript, mỗi thẻ gồm ảnh, tiêu đề đánh số 1–6 và mô tả ngắn: Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long và Động Phong Nha.

## Demo (Ảnh chụp giao diện)

![Giao diện Bài 14 - 6 kỳ quan thiên nhiên Việt Nam](preview.png)

## Structure (Cấu trúc)

```text
ex14/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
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

- `header` nền xanh lá `#2E7D32`, tiêu đề vàng `#FFEB3B`, căn giữa; `header` là con trực tiếp của `body`.
- Đoạn dẫn nhập in nghiêng, màu `#1b5e20`, `padding: 14px 24px`, có đường kẻ dưới `#e0e6df`.
- `CSS Grid` với `grid-template-columns: repeat(3, 1fr)`, `gap: 18px`, `padding: 20px 24px`.
- Kết xuất giao diện từ mảng dữ liệu: mảng `wonders` gồm 6 đối tượng `{ name, image, description }`, hàm `createWonderCard()` tạo từng `article` rồi gắn vào lưới bằng `forEach`.
- Thẻ `article` viền `#e0e6df`, bo góc 8px; ảnh `height: 150px; object-fit: cover` và có viền dưới xanh `3px solid #2E7D32`.
- Mỗi ảnh nằm trong `figure` có `tabindex="0"` và `aria-label`; `figure:focus-within` hiện viền xanh `#38bdf8` khi điều hướng bằng bàn phím.
- Ba ảnh đầu tải ngay (`loading="eager"`), ba ảnh cuối tải lười (`loading="lazy"`); ảnh có `width`, `height`, `decoding="async"`.
- Responsive: 2 cột ở màn hình vừa, 1 cột ở điện thoại.
- Class/ID đặt tên tiếng Anh; `footer` hiển thị tên và năm học.

## Usage (Cách chạy)

Mở file `index.html` bằng trình duyệt hiện đại. Ảnh nằm trong thư mục `images/`, không cần cài thêm thư viện.

## Author / Contact (Tác giả / Liên hệ)

- **Full name**: Đặng Phương Trang
- **Student ID**: 2551261090
- **Email**: 146441701+Chan082@users.noreply.github.com
- **GitHub**: [@Chan082](https://github.com/Chan082)
- **Course**: CSE122 - Lập trình Web
