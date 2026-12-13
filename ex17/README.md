# Bài 17 - Đăng ký tài khoản

## Description (Mô tả)

Biểu mẫu **Đăng ký tài khoản** kiểm tra dữ liệu ngay trên trình duyệt. Bốn trường Họ và tên, Email, Mật khẩu, Xác nhận mật khẩu được kiểm tra khi người dùng gõ và khi bấm **Đăng ký**. Ô nhập đổi viền đỏ/nền hồng khi sai, viền xanh khi đúng, kèm dòng thông báo `✗ lý do` hoặc `✓ Hợp lệ`.

## Demo (Ảnh chụp giao diện)

![Giao diện Bài 17 - Đăng ký tài khoản](preview.png)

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

- Bắt sự kiện `input` để kiểm tra ngay khi gõ và sự kiện `submit` để kiểm tra toàn bộ biểu mẫu.
- Quy tắc kiểm tra:
  - Họ và tên: không để trống, tối thiểu 2 ký tự.
  - Email: khớp biểu thức chính quy `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` (có `@` và tên miền phía sau). Khi sai, thông báo có dạng `✗ Email không hợp lệ (lý do)` — ví dụ `✗ Email không hợp lệ (sai định dạng)`.
  - Mật khẩu: tối thiểu 6 ký tự.
  - Xác nhận mật khẩu: không rỗng và trùng khớp với ô Mật khẩu.
- Thêm/bớt lớp `.loi` và `.ok` trên `<input>` để đổi viền, nền; dòng `.tb` nhận `.loi` / `.ok` để đổi màu chữ.
- Trạng thái sai: viền `2px solid #dc2626`, nền `#fef2f2`, thông báo đỏ `#dc2626`.
- Trạng thái đúng: viền `2px solid #16a34a`, nền `#ffffff`, thông báo xanh `#16a34a`.
- Đổi mật khẩu sẽ kiểm tra lại ô xác nhận; `preventDefault()` chặn gửi form, chỉ hiện thông báo thành công khi cả bốn trường hợp lệ.
- Biểu mẫu `.thedk` rộng `560px`, nền trắng, viền `#fed7aa`, bo góc `12px`, đặt trên nền kem cam `#fff7ed`; nút Đăng ký nền `#c2410c`, chữ trắng, rộng 100%, bo góc `8px`.
- Mỗi ô nhập liên kết với dòng thông báo qua `aria-describedby`; thông báo có `aria-live` và `aria-invalid` được cập nhật theo trạng thái.
- Responsive bằng `@media (max-width: 600px)`.

## Usage (Cách chạy)

Mở file `index.html` bằng trình duyệt hiện đại. Nhập dữ liệu để xem phản hồi trực tiếp, sau đó bấm **Đăng ký**. Không cần cài thêm thư viện.

## Author / Contact (Tác giả / Liên hệ)

- **Full name**: Đặng Phương Trang
- **Student ID**: 2551261090
- **Email**: 146441701+Chan082@users.noreply.github.com
- **GitHub**: [@Chan082](https://github.com/Chan082)
- **Course**: CSE122 - Lập trình Web
