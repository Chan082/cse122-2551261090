# Bài 07 - Chương trình khuyến mãi dầu gội Double Rich

## Description (Mô tả)

Trang tĩnh giới thiệu **chương trình khuyến mãi dầu gội Double Rich** theo bố cục hai cột. Phần đầu gồm tiêu đề đỏ “Công nghệ dầu gội dưỡng tóc mới” và dải băng hồng “TỎA SÁNG CÙNG DOUBLE RICH”. Nội dung bên trái hiển thị ảnh sản phẩm cùng các mục “Sản phẩm khuyến mãi” và “Đối tượng tham gia”; bên phải là mục “Cách thức nhận giải” với hai hình thức nhận giải khuyến khích và giải đặc biệt/nhất/nhì. Bố cục có vạch phân cách giữa hai cột, căn giữa trang và hỗ trợ responsive trên màn hình nhỏ.

## Demo (Ảnh chụp giao diện)

![Giao diện chương trình khuyến mãi Double Rich](preview.png)

## Structure (Cấu trúc)

```text
ex07/
├── index.html
├── css/
│   └── style.css
├── images/
│   └── DoubleRich.jpg
├── preview.png
└── README.md
```

## Techniques (Kỹ thuật chính)

- **Bố cục hai cột bằng CSS Grid**: `.promo-layout` dùng `grid-template-columns: minmax(0, 1fr) 1px minmax(0, 1fr)`; cột trái đặt `grid-column: 1; grid-row: 1`, cột phải đặt `grid-column: 3; grid-row: 1` để không bị đảo vị trí.
- **Vạch phân cách đúng chiều cao**: pseudo-element `.promo-layout::before` nằm ở `grid-column: 2; grid-row: 1; align-self: stretch` nên phủ hết chiều cao hàng nội dung.
- **Căn giữa khối chính**: `.promo-card` có `width: 860px; max-width: 100%; margin: 0 auto`.
- **Ảnh sản phẩm**: thẻ `<img>` có `src`, `alt` mô tả rõ nội dung, kèm `width="200"` và `height="200"` để hạn chế layout shift; CSS đặt `height: auto` để giữ tỉ lệ.
- **Tiêu đề mục**: dùng `<h2 class="section-title">` với dấu `□` bằng `::before`, màu đỏ chủ đạo `var(--primary)`.
- **Biến CSS** (`:root`): `--primary`, `--pink`, `--white`, `--divider`, `--text`, `--page-bg`, `--shadow` giúp đồng bộ màu và dễ chỉnh sửa.
- **Responsive**: `@media (max-width: 768px)` chuyển lưới về 1 cột, ẩn vạch dọc và thay bằng đường kẻ ngang, ảnh chuyển sang căn giữa; có điều chỉnh thêm ở `420px`.
- **Dark mode**: `@media (prefers-color-scheme: dark)` ghi đè biến màu để giao diện vẫn đọc rõ trong chế độ tối.

## Usage (Cách chạy)

1. Mở thư mục `ex07/`.
2. Mở file `index.html` bằng trình duyệt hiện đại (Chrome, Edge, Firefox).
3. Không cần cài đặt thư viện hay chạy server.

## Author / Contact (Tác giả / Liên hệ)

- **Họ tên**: Đặng Phương Trang
- **MSSV**: 2551261090
- **Email**: 146441701+Chan082@users.noreply.github.com
- **GitHub**: [@Chan082](https://github.com/Chan082)
- **Môn học**: CSE122 - Lập trình Web
