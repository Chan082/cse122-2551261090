# Bài 19 - Mũi Né: Huyền bí và quyến rũ

## Description (Mô tả)

Trang giới thiệu địa danh **“Mũi Né – Huyền bí và quyến rũ”** bố cục hai cột: ảnh đồi cát bên trái rộng 300px, bên phải là tiêu đề vàng đồng có bóng đổ nổi khối cùng khung nội dung viền nét đứt màu cam chứa hai đoạn văn giới thiệu Phan Thiết – Mũi Né. Các từ khóa địa danh trong bài được tô màu đỏ nổi bật.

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
├── preview.png
└── README.md
```

## Techniques (Kỹ thuật chính)

- Bố cục hai cột bằng `display: grid; grid-template-columns: 300px 1fr; gap: 28px; align-items: start`.
- Cột trái là `<figure>` chứa ảnh `images/muine.jpg`: rộng 100% cột (300px), `height: auto`, bo góc `8px`, đổ bóng `0 14px 30px rgba(0, 0, 0, 0.28)`.
- Tiêu đề `<h1>` màu vàng đồng `#C9A227`, cỡ `28px`, dùng **bóng đổ kép**: `text-shadow: 2px 2px 0 #B08D1E, 4px 4px 8px rgba(0, 0, 0, 0.3)`.
- Khung nội dung `.khung-noi-dung`: `border: 2px dashed #E07B00`, `border-radius: 8px`, `padding: 18px 22px`, chứa đúng hai đoạn `<p>` căn đều hai bên.
- Các từ khóa địa danh (Phan Thiết, Mũi Né, Bình Thuận, Hòn Rơm) được bọc trong `<span class="tu-khoa">` và tô màu đỏ `#C62828`.
- Responsive: dưới `720px` lưới chuyển về một cột, ảnh giới hạn `300px`, tiêu đề còn `24px`.

## Usage (Cách chạy)

Mở file `index.html` bằng trình duyệt hiện đại. Không cần cài thêm thư viện.

## Author / Contact (Tác giả / Liên hệ)

- **Full name**: Đặng Phương Trang
- **Student ID**: 2551261090
- **Email**: 146441701+Chan082@users.noreply.github.com
- **GitHub**: [@Chan082](https://github.com/Chan082)
- **Course**: CSE122 - Lập trình Web
