(() => {
  'use strict';

  const form = document.querySelector('#frmClb');
  const ketQua = document.querySelector('#ketQua');

  if (!form || !ketQua) {
    return;
  }

  const layGiaTri = (selector) => {
    const phanTu = form.querySelector(selector);
    return phanTu ? phanTu.value.trim() : '';
  };

  const layKyNang = () => {
    const daChon = form.querySelector('input[name="kn"]:checked');
    return daChon ? daChon.value : '';
  };

  const hienThongBao = (noiDung) => {
    ketQua.textContent = noiDung;
    ketQua.classList.remove('d-none');
  };

  const anThongBao = () => {
    ketQua.textContent = '';
    ketQua.classList.add('d-none');
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const hoTen = layGiaTri('#hoTen');
    const maSv = layGiaTri('#maSv');
    const lop = layGiaTri('#lop');
    const kyNang = layKyNang();

    hienThongBao(`Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNang}`);
  });

  form.addEventListener('reset', () => {
    anThongBao();
  });
})();
