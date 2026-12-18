(function () {
    'use strict';

    var nutGat = document.querySelector('.cong-gat');
    var trangThai = document.getElementById('trang-thai');
    var KHOA_LUU = 'ex22-che-do';

    if (!nutGat || !trangThai) {
        return;
    }

    function dangToi() {
        return document.body.classList.contains('toi');
    }

    function capNhatTrangThai() {
        var toi = dangToi();
        nutGat.setAttribute('aria-checked', toi ? 'true' : 'false');
        nutGat.setAttribute('aria-label', toi ? 'Chuyển sang chế độ sáng' : 'Chuyển sang chế độ tối');
        trangThai.textContent = toi
            ? 'Đây là giao diện ở chế độ TỐI (đang bật).'
            : 'Đây là giao diện ở chế độ SÁNG (đang tắt).';
    }

    function datCheDo(toi, luuLai) {
        document.body.classList.toggle('toi', toi);
        capNhatTrangThai();
        if (luuLai) {
            try {
                localStorage.setItem(KHOA_LUU, toi ? 'toi' : 'sang');
            } catch (e) {
                // Bỏ qua nếu localStorage không khả dụng.
            }
        }
    }

    function chuyenCheDo() {
        datCheDo(!dangToi(), true);
    }

    nutGat.addEventListener('click', chuyenCheDo);

    nutGat.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ' || event.key === 'Spacebar') {
            event.preventDefault();
            chuyenCheDo();
        }
    });

    // Đồng bộ trạng thái ban đầu: ưu tiên lựa chọn đã lưu, mặc định là Tối.
    var daLuu = null;
    try {
        daLuu = localStorage.getItem(KHOA_LUU);
    } catch (e) {
        daLuu = null;
    }

    if (daLuu === 'sang') {
        datCheDo(false, false);
    } else {
        datCheDo(true, false);
    }
})();
