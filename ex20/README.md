# Bài 20 - Hiệu ứng ảnh với CSS3 Filter &amp; Transform

## Description (Mô tả)

Phòng thí nghiệm hiệu ứng ảnh: một khung trưng bày nền tối `#1c2226`, bo góc `12px`, hiển thị ảnh hoa hồng cùng dòng chữ nghệ thuật **“Special For You”** in nghiêng, tô màu vàng ánh kim bằng `linear-gradient` kết hợp `background-clip: text`. Bên dưới là thanh điều khiển **13 nút** hiệu ứng: Gray, Xray, Invert, FlipH, FlipV, Glow, Shadow, Bold Shadow, DropShadow, Blur, Wave, Mask, Alpha. Mặc định nút **Gray** được chọn và ảnh ở trạng thái `grayscale(1)`; khi bấm một nút, nút đó sáng xanh `#0d6efd` và ảnh chuyển hiệu ứng với chuyển động mượt.

## Demo (Ảnh chụp giao diện)

![Giao diện Bài 20 - Hiệu ứng ảnh](preview.png)

## Structure (Cấu trúc)

```text
ex20/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   └── hoahong.gif
├── preview.png
└── README.md
```

## Techniques (Kỹ thuật chính)

- **Khung trưng bày** `.khung-anh`: rộng `640px`, nền `#1c2226`, `border-radius: 12px`, canh giữa trang; ảnh rộng `340px` (đúng tỉ lệ 53% như mẫu), bo góc `10px`.
- **Chữ ánh kim** `.chu-anh-kim`: `font-style: italic`, cỡ `27px`, gradient vàng nhiều sắc độ, `-webkit-background-clip: text; background-clip: text;` cùng `color: transparent` để chữ mang màu gradient.
- **13 hiệu ứng**:
  - `grayscale(1)` – Gray; `grayscale(1) invert(1)` – Xray; `invert(1)` – Invert.
  - `transform: scaleX(-1)` – FlipH; `scaleY(-1)` – FlipV.
  - `drop-shadow(...)` nhiều lớp – Glow, Shadow, Bold Shadow, DropShadow.
  - `blur(3px)` – Blur; `mask-image` radial-gradient – Mask; `opacity: 0.45` – Alpha.
- **Wave bằng SVG Filter**: thẻ `<svg>` ẩn chứa `<filter id="song">` với `feTurbulence` + `feDisplacementMap`, áp dụng qua `filter: url(#song)` để tạo gợn sóng.
- **Tương tác**: JavaScript gắn sự kiện cho từng nút, đổi lớp hiệu ứng trên ảnh, cập nhật `aria-pressed` và trạng thái `.dang-chon` (nền `#0d6efd`, chữ trắng). Ảnh có `transition` cho `filter`, `transform`, `opacity`, `mask-image` nên chuyển cảnh mượt.
- **Mặc định**: nút Gray có sẵn lớp `.dang-chon`, ảnh có sẵn `.hieu-ung-gray` nên mở trang là thấy ngay hiệu ứng xám.
- **Responsive**: dưới `720px`, khung thu về 100% bề rộng, ảnh co theo khung, chữ nghệ thuật còn `23px`, các nút tự xuống dòng; tại `360px` không tràn ngang.

## Usage (Cách chạy)

Mở file `index.html` bằng trình duyệt hiện đại (Chrome, Edge, Firefox). Không cần cài thêm thư viện.

## Author / Contact (Tác giả / Liên hệ)

- **Full name**: Đặng Phương Trang
- **Student ID**: 2551261090
- **Email**: 146441701+Chan082@users.noreply.github.com
- **GitHub**: [@Chan082](https://github.com/Chan082)
- **Course**: CSE122 - Lập trình Web
