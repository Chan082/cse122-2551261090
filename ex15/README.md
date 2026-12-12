# Bài 15 - Máy tính bỏ túi

## Description (Mô tả)

Máy tính bỏ túi chạy bằng JavaScript với màn hình hai dòng: dòng trên hiển thị biểu thức đang nhập, dòng dưới hiển thị kết quả. Bàn phím gồm 4 cột, 5 hàng: chữ số `0-9`, dấu chấm, các phép tính `+ − × ÷ %`, dấu ngoặc, nút `C` xóa và nút `=` tính kết quả. Có thể bấm chuột hoặc gõ phím trên bàn phím máy tính.

## Demo (Ảnh chụp giao diện)

![Giao diện Bài 15 - Máy tính bỏ túi](preview.png)

## Structure (Cấu trúc)

```text
ex15/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── preview.png
└── README.md
```

## Techniques (Kỹ thuật chính)

- `CSS Grid` với `grid-template-columns: repeat(4, 1fr)` và `gap: 8px`; phím `0` dùng `grid-column: span 2` nên chiếm hai cột.
- `.maytinh` rộng `320px`, nền `#111827`, bo góc `16px`, đổ bóng `0 20px 50px rgba(0, 0, 0, 0.5)`.
- `.man-hinh` nền `#022C22`, chữ `#4ADE80`, font monospace, canh phải; `.phep-tinh` hiển thị biểu thức, `.ket-qua` hiển thị kết quả cỡ `34px`.
- Màu phím: phím số `#25313F`, phím toán tử `#0D6EFD`, phím `C` `#DC2626`, phím `=` `#16A34A`.
- Bắt sự kiện `click` trên `.ban-phim` bằng `event.target.closest("button[data-value]")`.
- Lưu biểu thức trong biến, hiển thị ở `.phep-tinh` và kết quả ở `.ket-qua`.
- Đổi ký hiệu `× ÷ −` sang `* / -`; kiểm tra biểu thức chỉ gồm số, toán tử, dấu ngoặc và `%` rồi tính bằng `Function` (không dùng `eval` trực tiếp).
- Xử lý chia cho 0, biểu thức sai hoặc thiếu ngoặc bằng thông báo “Lỗi”; phím `C` xóa toàn bộ.
- Hỗ trợ bàn phím vật lý: chữ số, `+ - * / % ( )`, `Enter`/`=` tính, `Backspace` xóa lùi, `Esc` xóa hết.

## Usage (Cách chạy)

Mở file `index.html` bằng trình duyệt hiện đại, bấm các nút hoặc gõ phím để tính. Không cần cài thêm thư viện.

## Author / Contact (Tác giả / Liên hệ)

- **Full name**: Đặng Phương Trang
- **Student ID**: 2551261090
- **Email**: 146441701+Chan082@users.noreply.github.com
- **GitHub**: [@Chan082](https://github.com/Chan082)
- **Course**: CSE122 - Lập trình Web
