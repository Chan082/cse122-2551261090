# Bài 23 - Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

## Description (Mô tả)

Trang **thư viện ảnh danh thắng Việt Nam** gồm 6 bức ảnh xếp trên lưới 3 cột. Mỗi ô ảnh bo góc 12px, đổ bóng mềm và cắt phần ảnh tràn khung bằng `overflow: hidden`. Ảnh cao 180px với `object-fit: cover`, phóng to mượt `scale(1.12)` khi rê chuột. Ở đáy mỗi ô là lớp phủ `.lop-phu` dùng `position: absolute` và `linear-gradient` từ trong suốt sang đen, làm nổi bật tên địa danh màu trắng.

## Demo (Ảnh chụp giao diện)

![Giao diện Bài 23 - Thư viện ảnh với hiệu ứng Hover](preview.png)

## Structure (Cấu trúc)

```text
ex23/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
├── preview.png
└── README.md
```

## Techniques (Kỹ thuật chính)

- **Lưới 3 cột** `.luoi-anh`: `display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px`, khung trang rộng tối đa 1000px căn giữa.
- **Ô ảnh** `.o-anh`: `position: relative`, cao 180px, `border-radius: 12px`, `overflow: hidden` để cắt phần ảnh phóng to, đổ bóng mềm `0 10px 24px rgba(15, 23, 42, 0.14)`.
- **Ảnh** `.o-anh img`: `width: 100%; height: 180px; object-fit: cover; display: block` và `transition: transform 0.45s cubic-bezier(0.2, 0.7, 0.3, 1)`.
- **Hover zoom**:
  ```css
  .o-anh:hover img,
  .o-anh:focus-within img {
      transform: scale(1.12);
  }
  ```
  Mỗi ô ảnh có `tabindex="0"` để bàn phím cũng kích hoạt được hiệu ứng, kèm viền `outline` khi focus.
- **Lớp phủ** `.lop-phu`: `position: absolute; inset: 0;` dùng flex đưa chữ xuống đáy, nền `linear-gradient(to top, rgba(0,0,0,0.78), rgba(0,0,0,0.48) 34%, rgba(0,0,0,0.12) 64%, transparent)`, chữ trắng 17px có `text-shadow`; `pointer-events: none` để không chặn thao tác.
- **Responsive**: dưới `860px` chuyển lưới 2 cột; dưới `560px` chuyển 1 cột, thu nhỏ tiêu đề còn 21px. Trang không tràn ngang ở 360px.
- **Không dùng ảnh ngoài** hay thư viện/framework; toàn bộ hình ảnh nằm trong `images/` và gọi bằng đường dẫn tương đối.

## Usage (Cách chạy)

Mở `index.html` (tệp `bai23.html` của đề) bằng trình duyệt hiện đại như Chrome, Edge hoặc Firefox. Rê chuột lên từng ảnh để xem hiệu ứng phóng to; có thể dùng phím Tab để focus và kích hoạt hiệu ứng bằng bàn phím.

## Author / Contact (Tác giả / Liên hệ)

- **Full name**: Đặng Phương Trang
- **Student ID**: 2551261090
- **Email**: 146441701+Chan082@users.noreply.github.com
- **GitHub**: [@Chan082](https://github.com/Chan082)
- **Course**: CSE122 - Lập trình Web
