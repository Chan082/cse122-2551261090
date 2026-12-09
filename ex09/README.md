# Bài 09 - Trang Hồ sơ cá nhân trực tuyến (CV Online)

## Description (Mô tả)

Trang CV cá nhân của sinh viên Nguyễn Văn An, gồm hai cột: cột trái nền xanh chuyển sắc với ảnh đại diện dạng chữ viết tắt, họ tên và thông tin liên hệ; cột phải nền trắng với giới thiệu, kỹ năng, học vấn và liên kết.

## Demo (Ảnh chụp giao diện)

![Giao diện Bài 09](preview.png)

## Structure (Cấu trúc)

```text
ex09/
├── index.html
├── css/
│   └── style.css
├── preview.png
└── README.md
```

## Techniques (Kỹ thuật chính)

- CSS Grid chia bố cục `280px 1fr`, bo góc và cắt nội dung bằng `overflow: hidden`.
- Ảnh đại diện chữ “NA” vẽ hoàn toàn bằng CSS, căn giữa bằng Flexbox, `border-radius: 50%`.
- Cột trái dùng `linear-gradient` từ `#1565C0` sang `#0D3F7A`.
- Kỹ năng hiển thị dạng chip với `border-radius: 999px`.
- Responsive và có `@media print` để in CV gọn hơn.

## Usage (Cách chạy)

Mở file `index.html` bằng trình duyệt hiện đại. Không cần cài thêm thư viện hay hình ảnh ngoài.
