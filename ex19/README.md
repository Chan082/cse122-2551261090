# Bài 19 - Mũi Né: Huyền bí và quyến rũ

## Description (Mô tả)

Trang giới thiệu địa danh **"Mũi Né – Huyền bí và quyến rũ"** bố cục hai cột: ảnh đồi cát bên trái rộng `300px`, bên phải là tiêu đề vàng đồng có bóng đổ xám nhạt cùng khung nội dung viền nét đứt màu cam chứa hai đoạn văn giới thiệu Phan Thiết - Mũi Né. Các địa danh **Mũi Né** và **Hòn Rơm** được tô đỏ nổi bật.

## Demo (Ảnh chụp giao diện)

![Giao diện Bài 19 - Mũi Né](preview.png)

## Structure (Cấu trúc)

```text
ex19/
├── index.html
├── css/
│   └── style.css
├── images/
│   └── muine.jpg
├── .gitignore
├── preview.png
└── README.md
```

## Techniques (Kỹ thuật chính)

- HTML ngữ nghĩa: `main > article > figure + div.content-col (header + section)`.
- Nội dung HTML chuẩn hóa UTF-8 tiếng Việt (`meta charset="UTF-8"`).
- Bố cục hai cột bằng `display: grid; grid-template-columns: 300px 1fr; gap: 28px; align-items: start`.
- Cột trái là `<figure>` chứa ảnh `images/muine.jpg`: rộng 100% cột (`300px`), `height: auto`, bo góc `8px`, đổ bóng `box-shadow`.
- Ảnh có `alt="Đồi cát Mũi Né"` để hiện chữ thay thế khi ảnh không tải được.
- Tiêu đề `<h1>` màu vàng đồng `#C9A227`, cỡ `28px`, bóng đổ xám nhạt phía sau (`text-shadow: 2px 2px 0 #D9D9D9, 4px 4px 8px rgba(0, 0, 0, 0.15)`).
- Khung nội dung `.content-box`: nền trắng, viền `2px dashed #E07B00`, bo góc `8px`, chứa hai đoạn `<p>` căn đều hai bên.
- Hai địa danh được tô đỏ theo đề (`Mũi Né`, `Hòn Rơm`) bằng `<span class="place-name">` màu `#C62828`.
- Nền trang trắng, responsive dưới `720px`.

## Usage (Cách chạy)

Mở file `index.html` bằng trình duyệt hiện đại. Không cần cài thêm thư viện.

<<<<<<< HEAD
## Đối chiếu yêu cầu

| Yêu cầu | Trạng thái |
| --- | --- |
| Cột trái 300px, ảnh `images/muine.jpg`, bo góc 8px, box-shadow | Đạt |
| Cột phải 1fr | Đạt |
| Tiêu đề `Mũi Né – Huyền bí và quyến rũ`, `#C9A227`, 28px, text-shadow | Đạt |
| Khung nội dung `2px dashed #E07B00`, bo góc 8px, 2 đoạn văn | Đạt |
| Hai địa danh `Mũi Né`, `Hòn Rơm` tô đỏ `#C62828` | Đạt |
| Đoạn 2 đúng nội dung đề (`Bờ biển Hòn Rơm... sóng chạy dưới chân...`) | Đạt |
| Ảnh lỗi hiện chữ `Đồi cát Mũi Né` | Đạt |
| Nền trắng, nội dung UTF-8 tiếng Việt chuẩn | Đạt |

=======
>>>>>>> 460b88a87fdab5be324deb44028be6df371af874
## Author / Contact (Tác giả / Liên hệ)

- **Full name**: Đặng Phương Trang
- **Student ID**: 2551261090
- **Email**: 146441701+Chan082@users.noreply.github.com
- **GitHub**: [@Chan082](https://github.com/Chan082)
- **Course**: CSE122 - Lập trình Web
