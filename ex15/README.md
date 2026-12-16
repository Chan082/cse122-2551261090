# Bài 15 - Máy tính bỏ túi

## Description (Mô tả)

Máy tính bỏ túi chạy bằng JavaScript với màn hình hai dòng: dòng trên hiển thị biểu thức đang nhập, dòng dưới hiển thị kết quả. Bàn phím 4 cột × 5 hàng gồm chữ số `0-9`, dấu chấm, các phép tính `+ − × ÷ %`, hai nút ngoặc `(` và `)` riêng biệt, nút `C` xóa và nút `=` tính kết quả. Có thể bấm chuột hoặc gõ phím trên bàn phím máy tính.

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
├── .gitignore
├── package.json
├── preview.png
└── README.md
```

## Techniques (Kỹ thuật chính)

- `CSS Grid` với `grid-template-columns: repeat(4, 1fr)` và `gap: 8px`; phím `0` dùng `grid-column: span 2`. Cặp nút `(` / `)` nằm trong một ô grid nhưng là hai `<button>` độc lập, nên vẫn giữ đúng 4 × 5 ô.
- `.maytinh` rộng `320px`, nền `#111827`, bo góc `16px`, đổ bóng `0 20px 50px rgba(0, 0, 0, 0.5)`.
- `.man-hinh` nền `#022C22`, chữ `#4ADE80`, font monospace, canh phải; `.phep-tinh` hiển thị biểu thức, `.ket-qua` hiển thị kết quả cỡ `34px`.
- Màu phím dùng biến CSS: phím số `#25313F`, phím toán tử `#0D6EFD`, phím `C` `#DC2626`, phím `=` `#16A34A`.
- **Không dùng `eval` hay `Function()`**: `tokenize()` tách biểu thức thành token và `parse()` tính bằng recursive descent (xử lý dấu âm một ngôi, `%` hậu tố, ngoặc, `× ÷`, `+ −`). Mọi ký tự ngoài whitelist bị từ chối.
- `%` là phần trăm hậu tố: `50% = 0.5`, `(50+10)% = 0.6`. Khi gõ số ngay sau `%`, script chèn `×` rõ ràng: `10%3` trên bàn phím trở thành `10%×3 = 0.3`. `5--2` được hiểu là `5−(−2) = 7`.
- Chia cho 0, sai cú pháp hoặc thiếu ngoặc sẽ hiện `Lỗi`; `.ket-qua` nhận class `.loi` với màu đỏ `#F87171`. Class này được gỡ khi xóa hoặc bắt đầu biểu thức mới.
- Dùng arrow function và phương thức mảng hiện đại (`filter`, `reduce`, `includes`, `split`), script tải với `defer`.
- `.ban-phim` có `role="group"` + `aria-label="Bàn phím máy tính"`; các nút toán tử có nhãn riêng (Cộng, Trừ, Nhân, Chia, Phần trăm, Mở ngoặc, Đóng ngoặc...).

## Bảng phím tắt

| Phím | Chức năng |
| --- | --- |
| `0` - `9`, `.` | Nhập số / dấu thập phân |
| `+`, `-`, `*`, `x` | Cộng, trừ, nhân |
| `/` | Chia |
| `%` | Phần trăm |
| `(`, `)` | Mở / đóng ngoặc |
| `Enter` hoặc `=` | Tính kết quả |
| `Backspace` | Xóa một ký tự cuối |
| `Esc` hoặc `Delete` | Xóa toàn bộ (tương đương `C`) |

## Usage (Cách chạy)

Mở trực tiếp `ex15/index.html` bằng trình duyệt hiện đại. Không cần cài thêm thư viện.

Hoặc chạy từ thư mục gốc repo bằng server tĩnh:

```bash
npx serve ex15
```

Nếu đang ở trong `ex15/`, có thể dùng:

```bash
npm run start
```

## Đối chiếu với yêu cầu

| Yêu cầu | Trạng thái |
| --- | --- |
| Khung `.maytinh` 320px, nền `#111827`, bo `16px`, bóng `0 20px 50px rgba(0,0,0,0.5)` | Đạt |
| Màn hình 2 dòng `.phep-tinh` / `.ket-qua` 34px, nền `#022C22`, chữ `#4ADE80`, monospace, canh phải | Đạt |
| Grid 4 cột × 5 hàng, phím `0` chiếm 2 cột | Đạt |
| Các nút `+ − × ÷ % ( )`, `C`, `=` với màu đúng spec | Đạt (ngoặc là 2 nút riêng) |
| Tính biểu thức an toàn, xử lý lỗi | Đạt (tokenizer + parser, không `Function()`/`eval`) |
| Trợ năng & cấu trúc dự án | Đạt (`role="group"`, `aria-label`, `.gitignore`, `package.json`) |

## Author / Contact (Tác giả / Liên hệ)

- **Full name**: Đặng Phương Trang
- **Student ID**: 2551261090
- **Email**: 146441701+Chan082@users.noreply.github.com
- **GitHub**: [@Chan082](https://github.com/Chan082)
- **Course**: CSE122 - Lập trình Web
