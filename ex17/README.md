# Bài 17 - Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

## Description (Mô tả)

Biểu mẫu **Đăng ký tài khoản** kiểm tra dữ liệu ngay khi người dùng nhập và khi bấm **Đăng ký**. Bốn trường được kiểm tra: Họ tên, Email, Mật khẩu và Xác nhận mật khẩu. Mỗi trường hiển thị viền đỏ/xanh và dòng thông báo lỗi hoặc “Hợp lệ” tương ứng.

## Demo (Ảnh chụp giao diện)

![Giao diện Bài 17 - Kiểm tra dữ liệu biểu mẫu](preview.png)

## Structure (Cấu trúc)

```text
ex17/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── preview.png
└── README.md
```

## Techniques (Kỹ thuật chính)

- Bắt sự kiện `input` để kiểm tra ngay khi nhập và sự kiện `submit` để kiểm tra toàn bộ.
- Quy tắc kiểm tra:
  - Họ tên: không để trống, tối thiểu 2 ký tự.
  - Email: có `@` và tên miền hợp lệ (có dấu chấm).
  - Mật khẩu: tối thiểu 6 ký tự.
  - Xác nhận: không để trống và trùng khớp mật khẩu.
- Thêm/bớt lớp `.loi` và `.ok` trên `input` để đổi viền, nền và màu chữ.
- Hiển thị thông báo trong `div.tb` với ký hiệu `✗` / `✓`.
- `preventDefault()` chặn gửi form; khi hợp lệ hiện thông báo đăng ký thành công.
- Giao diện thẻ trắng viền cam, nền `#fff7ed`, responsive bằng `@media`.

## Usage (Cách chạy)

Mở file `index.html` bằng trình duyệt hiện đại. Nhập dữ liệu vào từng ô để xem kiểm tra trực tiếp, sau đó bấm **Đăng ký**. Không cần cài thêm thư viện.
