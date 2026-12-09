# Bài 12 - Ứng dụng In lịch theo Ngày - Tháng - Năm

## Description (Mô tả)

Ứng dụng hiển thị năm, tháng, ngày và thứ trong tuần. Người dùng nhập Ngày, Tháng, Năm rồi bấm **In lịch** để cập nhật kết quả ngay mà không tải lại trang. Trang còn hiển thị lời chào theo giờ hiện tại và báo lỗi khi ngày không hợp lệ.

## Demo (Ảnh chụp giao diện)

![Giao diện Bài 12](preview.png)

## Structure (Cấu trúc)

```text
ex12/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── preview.png
└── README.md
```

## Techniques (Kỹ thuật chính)

- JavaScript thuần thao tác DOM, bắt sự kiện `submit` của form.
- `Date` và `Intl.DateTimeFormat("vi-VN")` để tính thứ trong tuần.
- Kiểm tra dữ liệu: ngày 1–31, tháng 1–12, năm 1900–2100, chặn ngày không tồn tại.
- Lời chào tự đổi theo giờ: sáng, chiều, tối.
- Giao diện responsive bằng Flexbox và `@media`.

## Usage (Cách chạy)

Mở file `index.html` bằng trình duyệt hiện đại, nhập ngày/tháng/năm và bấm **In lịch**. Không cần cài thêm thư viện.
