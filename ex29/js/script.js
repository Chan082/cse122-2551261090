const layPhanTu = (selector) => document.querySelector(selector);
const layDanhSach = (selector) => Array.from(document.querySelectorAll(selector));

const capNhatTrangHienTai = (nutDuocChon) => {
  const mucDuocChon = nutDuocChon.closest('.page-item');
  layDanhSach('.pagination .page-item').forEach((muc) => {
    const laHienTai = muc === mucDuocChon;
    muc.classList.toggle('active', laHienTai);
    const lienKet = muc.querySelector('.page-link');
    if (laHienTai) {
      lienKet?.setAttribute('aria-current', 'page');
    } else {
      lienKet?.removeAttribute('aria-current');
    }
  });
};

const khoiTaoPhanTrang = () => {
  if (!layPhanTu('.pagination')) return;

  const cacNutSoTrang = layDanhSach('.pagination .page-item:not(.disabled) .page-link')
    .filter((nut) => /^\d+$/.test(nut.textContent.trim()));

  cacNutSoTrang.forEach((nut) => {
    nut.addEventListener('click', (event) => {
      event.preventDefault();
      capNhatTrangHienTai(nut);
    });
  });
};

khoiTaoPhanTrang();
