(function () {
    'use strict';

    var anh = document.getElementById('anh-hieu-ung');
    var cacNut = Array.prototype.slice.call(document.querySelectorAll('.nut'));

    if (!anh || cacNut.length === 0) {
        return;
    }

    function chonHieuUng(nut) {
        var tenHieuUng = nut.getAttribute('data-hieu-ung');

        // Nút đang chọn và ảnh đã mang hiệu ứng này thì không làm gì.
        if (nut.classList.contains('dang-chon') && anh.classList.contains('hieu-ung-' + tenHieuUng)) {
            return;
        }

        cacNut.forEach(function (n) {
            n.classList.remove('dang-chon');
            n.setAttribute('aria-pressed', 'false');
        });

        nut.classList.add('dang-chon');
        nut.setAttribute('aria-pressed', 'true');

        // Xóa hiệu ứng cũ rồi thêm hiệu ứng mới để transition chạy mượt.
        anh.className = 'anh-hieu-ung';
        void anh.offsetWidth;
        anh.classList.add('hieu-ung-' + tenHieuUng);
    }

    cacNut.forEach(function (nut) {
        nut.addEventListener('click', function () {
            chonHieuUng(nut);
        });
    });

    // Mặc định chọn nút Gray (grayscale(1)) khi mở trang.
    chonHieuUng(document.querySelector('.nut[data-hieu-ung="gray"]'));
})();
