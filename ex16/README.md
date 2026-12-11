# Bài 16 - Ứng dụng Danh sách việc cần làm (To-do List)

## Description (Mô tả)

Ứng dụng quản lý việc cần làm: thêm việc mới bằng nút **Thêm** hoặc phím `Enter`, đánh dấu hoàn thành bằng ô kiểm, xóa việc bằng nút **Xóa**. Dòng chân trang tự cập nhật số việc chưa hoàn thành theo thời gian thực.

## Demo (Ảnh chụp giao diện)

![Giao diện Bài 16 - Ứng dụng Danh sách việc cần làm](preview.png)

## Structure (Cấu trúc)

```text
ex16/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── preview.png
└── README.md
```

## Techniques (Kỹ thuật chính)

- Bắt sự kiện `submit` của form để thêm việc, chặn tải lại trang bằng `preventDefault()`.
- Tạo phần tử mới bằng `document.createElement` và `appendChild`.
- Ủy quyền sự kiện (event delegation) trên danh sách để bật/tắt `.is-done` và xóa việc.
- Đếm việc chưa hoàn thành bằng `querySelectorAll(".task-item")`.
- Việc đã xong: ô kiểm tím, chữ gạch ngang và màu xám.
- Giao diện thẻ trắng bo góc, header tím `#6d28d9`, responsive bằng `@media`.
- Class/ID đặt tên tiếng Anh; `header` cấp trang là con trực tiếp của `body`, tách khỏi `main`.
- Ô nhập, ô kiểm và vùng thống kê có `aria-label` / `aria-live` để hỗ trợ trình đọc màn hình.

## Usage (Cách chạy)

Mở file `index.html` bằng trình duyệt hiện đại. Nhập tên việc rồi bấm **Thêm** hoặc nhấn `Enter`. Không cần cài thêm thư viện.

## Author / Contact (Tác giả / Liên hệ)

- **Full name**: Đặng Phương Trang
- **Student ID**: 2551261090
- **Email**: 146441701+Chan082@users.noreply.github.com
- **GitHub**: [@Chan082](https://github.com/Chan082)
- **Course**: CSE122 - Lập trình Web
