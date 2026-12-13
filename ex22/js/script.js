(function () {
    'use strict';

    var than = document.body;
    var nutGat = document.querySelector('.cong-gat');
    var ghiChu = document.getElementById('ghi-chu');
    var metaMau = document.getElementById('mau-giao-dien');

    if (!nutGat) {
        return;
    }

    function dangToi() {
        return than.classList.contains('toi');
    }

    function capNhatGiaoDien() {
        var toi = dangToi();

        nutGat.setAttribute('aria-checked', toi ? 'true' : 'false');
        nutGat.setAttribute('aria-label', toi ? 'Chuyển sang chế độ sáng' : 'Chuyển sang chế độ tối');

        if (ghiChu) {
            ghiChu.textContent = toi
                ? 'Đây là giao diện ở chế độ Tối (Đúng bài).'
                : 'Đây là giao diện ở chế độ Sáng (Đúng bài).';
        }

        if (metaMau) {
            metaMau.setAttribute('content', toi ? '#0f172a' : '#ffffff');
        }
    }

    nutGat.addEventListener('click', function () {
        than.classList.toggle('toi');
        capNhatGiaoDien();
    });

    // Đồng bộ trạng thái ban đầu của nút với lớp .toi trên <body>.
    capNhatGiaoDien();
})();
