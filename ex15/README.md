# Bài 15 - Máy tính bỏ túi

## Description (Mô tả)

Máy tính bỏ túi chạy bằng JavaScript với màn hình hiển thị biểu thức và kết quả. Bàn phím gồm 4 cột, 5 hàng: chữ số, các phép tính `+ − × ÷`, dấu ngoặc, nút `C` xóa và nút `=` tính kết quả. Có thể bấm chuột hoặc gõ phím trên bàn phím máy tính.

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

- Bắt sự kiện `click` trên bàn phím bằng `event.target.closest("button[data-value]")`.
- Lưu biểu thức trong biến, hiển thị ở `.phep-tinh` và kết quả ở `.ket-qua`.
- Đổi ký hiệu `× ÷ −` sang `* / -` trước khi tính.
- Kiểm tra biểu thức chỉ chứa số, toán tử và dấu ngoặc rồi tính an toàn bằng `Function`.
- Xử lý chia cho 0 và biểu thức sai bằng thông báo “Lỗi”.
- Hỗ trợ bàn phím: số, toán tử, `Enter` (=), `Backspace`, `Esc` (C).

## Usage (Cách chạy)

Mở file `index.html` bằng trình duyệt hiện đại, bấm các nút hoặc gõ phím để tính. Không cần cài thêm thư viện.
