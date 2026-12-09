# Bài 10 - Trang Biểu mẫu liên hệ khách hàng (HTML5 Form)

## Description (Mô tả)

Biểu mẫu liên hệ gồm tiêu đề và mô tả, các ô nhập Họ tên, Email, Số điện thoại, Chủ đề, Nội dung, hộp kiểm đồng ý nhận phản hồi và hai nút Gửi liên hệ / Nhập lại. Các trường bắt buộc được kiểm tra bằng HTML5.

## Demo (Ảnh chụp giao diện)

![Giao diện Bài 10](preview.png)

## Structure (Cấu trúc)

```text
ex10/
├── index.html
├── css/
│   └── style.css
├── preview.png
└── README.md
```

## Techniques (Kỹ thuật chính)

- Form HTML5 với `label for`, các kiểu nhập `text`, `email`, `tel`, `select`, `textarea`, `checkbox`.
- CSS Grid chia các hàng hai cột, tự chuyển thành một cột trên màn hình nhỏ.
- Trạng thái `:focus` có viền và bóng đổ màu xanh.
- Nút Gửi nền `#0F766E`, nút Nhập lại nền xám nhạt.
- Responsive bằng `@media`.

## Usage (Cách chạy)

Mở file `index.html` bằng trình duyệt hiện đại. Không cần cài thêm thư viện hay hình ảnh ngoài.
