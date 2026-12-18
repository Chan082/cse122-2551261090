# Bài 20 - Phòng thí nghiệm hiệu ứng ảnh với CSS3 &amp; SVG Filter

## Description (Mô tả)

Phòng thí nghiệm hiệu ứng ảnh: khung trưng bày nền tối `#1c2226`, bo góc `12px`, hiển thị ảnh hoa hồng cùng dòng chữ nghệ thuật **"Special For You"** in nghiêng, màu vàng ánh kim bằng `linear-gradient` kết hợp `background-clip: text`. Bên dưới là thanh điều khiển **13 nút** hiệu ứng: Gray, Xray, Invert, FlipH, FlipV, Glow, Shadow, Bold Shadow, DropShadow, Blur, Wave, Mask, Alpha. Mặc định nút **Gray** được chọn và ảnh ở trạng thái `grayscale(1)`; khi bấm nút khác, nút đó sáng xanh `#0d6efd` và ảnh chuyển hiệu ứng mượt.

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

- **Khung trưng bày** `.image-frame`: nền `#1c2226`, `border-radius: 12px`, căn giữa; ảnh `images/hoahong.gif` bo góc, có `alt="Hoa hồng"` (khi lỗi ảnh sẽ hiện chữ Hoa hồng).
- **Chữ ánh kim** `.gold-caption`: `font-style: italic`, gradient vàng nhiều sắc độ, `background-clip: text` + `color: transparent`.
- **13 hiệu ứng**:
  - `grayscale(1)` - Gray; `grayscale(1) invert(1)` - Xray; `invert(1)` - Invert.
  - `transform: scaleX(-1)` - FlipH; `scaleY(-1)` - FlipV.
  - `drop-shadow(...)` nhiều lớp - Glow, Shadow, Bold Shadow, DropShadow.
  - `blur(3px)` - Blur; `mask-image` radial-gradient - Mask; `opacity: 0.45` - Alpha.
- **Wave bằng SVG filter**: `<filter id="song">` dùng `feTurbulence` + `feDisplacementMap`, áp dụng qua `filter: url(#song)`.
- **Tương tác**: JavaScript đổi class hiệu ứng trên ảnh, cập nhật trạng thái nút `.is-active` và `aria-pressed`. Ảnh có `transition` cho `filter/transform/opacity/mask-image` nên chuyển mượt.
- **Mặc định**: nút Gray active (`#0d6efd`) và ảnh có class `effect-gray` khi mở trang.
- **Responsive**: dưới `720px` khung co theo màn hình, nút tự xuống dòng.

## Usage (Cách chạy)

Mở file `index.html` bằng trình duyệt hiện đại (Chrome, Edge, Firefox). Không cần cài thêm thư viện.

## Đối chiếu yêu cầu

| Yêu cầu | Trạng thái |
| --- | --- |
| Khung `.khung-anh`/`.image-frame` nền `#1c2226`, bo góc 12px | Đạt |
| Ảnh `images/hoahong.gif` + chữ “Special For You” vàng ánh kim gradient | Đạt |
| 13 nút hiệu ứng đúng danh sách | Đạt |
| Mặc định Gray chọn, `grayscale(1)` | Đạt |
| Bấm nút: nút active xanh `#0d6efd`, ảnh đổi hiệu ứng, transition mượt | Đạt |
| Wave dùng SVG `<filter id="song">` | Đạt |
| Ảnh lỗi hiện chữ `Hoa hồng` | Đạt |

## Author / Contact (Tác giả / Liên hệ)

- **Full name**: Đặng Phương Trang
- **Student ID**: 2551261090
- **Email**: 146441701+Chan082@users.noreply.github.com
- **GitHub**: [@Chan082](https://github.com/Chan082)
- **Course**: CSE122 - Lập trình Web
