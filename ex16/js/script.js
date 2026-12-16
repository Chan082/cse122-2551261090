// Bài 16 - Danh sách việc cần làm: quản lý mảng trạng thái và cập nhật DOM
const formViec = document.getElementById("form-viec");
const oNhap = document.getElementById("o-nhap");
const danhSach = document.getElementById("danh-sach");
const chanTrang = document.getElementById("chan-trang");

// Mảng trạng thái: mỗi phần tử gồm tên việc và trạng thái hoàn thành.
const danhSachViec = [
    { ten: "Hoàn thành bài tập Lập trình Web", xong: true },
    { ten: "Đọc chương HTML5 cơ bản", xong: true },
    { ten: "Làm bài tập CSS Grid", xong: false },
    { ten: "Quay video OBS nộp bài", xong: false }
];

// Đếm việc chưa hoàn thành bằng filter() và cập nhật dòng chân trang.
const capNhatChanTrang = () => {
    const chuaXong = danhSachViec.filter((viec) => !viec.xong).length;
    chanTrang.textContent = `Còn ${chuaXong} việc chưa hoàn thành`;
};

// Tạo một dòng <li> từ dữ liệu công việc.
const taoDongViec = (viec, viTri) => {
    const dong = document.createElement("li");
    dong.dataset.viTri = viTri;
    dong.classList.toggle("done", viec.xong);

    const oKiem = document.createElement("input");
    oKiem.type = "checkbox";
    oKiem.className = "o-kiem";
    oKiem.checked = viec.xong;
    oKiem.setAttribute("aria-label", `Đánh dấu hoàn thành: ${viec.ten}`);

    const tenViec = document.createElement("span");
    tenViec.className = "ten-viec";
    tenViec.textContent = viec.ten;

    const nutXoa = document.createElement("button");
    nutXoa.type = "button";
    nutXoa.className = "nut-xoa";
    nutXoa.textContent = "Xoá";
    nutXoa.setAttribute("aria-label", `Xoá việc: ${viec.ten}`);

    dong.append(oKiem, tenViec, nutXoa);
    return dong;
};

// Vẽ lại danh sách từ mảng trạng thái bằng map() + replaceChildren().
const veDanhSach = () => {
    danhSach.replaceChildren(...danhSachViec.map(taoDongViec));
    capNhatChanTrang();
};

// Đổi trạng thái hoàn thành của một việc.
const doiTrangThai = (viTri) => {
    const viec = danhSachViec[viTri];
    if (!viec) {
        return;
    }
    viec.xong = !viec.xong;

    const dong = danhSach.children[viTri];
    if (dong) {
        dong.classList.toggle("done", viec.xong);
        dong.querySelector(".o-kiem").checked = viec.xong;
    }
    capNhatChanTrang();
};

// Thêm việc mới khi gửi form (bấm nút Thêm hoặc nhấn Enter).
formViec.addEventListener("submit", (event) => {
    event.preventDefault();

    const ten = oNhap.value.trim();
    if (ten === "") {
        oNhap.focus();
        return;
    }

    danhSachViec.push({ ten, xong: false });
    veDanhSach();
    oNhap.value = "";
    oNhap.focus();
});

// Ủy quyền sự kiện: bấm dòng để đổi trạng thái, bấm Xoá để xóa.
danhSach.addEventListener("click", (event) => {
    const dong = event.target.closest("li");
    if (!dong) {
        return;
    }
    const viTri = Number(dong.dataset.viTri);

    if (event.target.closest(".nut-xoa")) {
        danhSachViec.splice(viTri, 1);
        veDanhSach();
        return;
    }

    // Ô vuông tự đổi trạng thái qua sự kiện change, tránh đổi hai lần.
    if (event.target.classList.contains("o-kiem")) {
        return;
    }
    doiTrangThai(viTri);
});

// Đồng bộ trạng thái khi người dùng bấm trực tiếp vào ô vuông.
danhSach.addEventListener("change", (event) => {
    if (!event.target.classList.contains("o-kiem")) {
        return;
    }
    const dong = event.target.closest("li");
    const viTri = Number(dong.dataset.viTri);
    const viec = danhSachViec[viTri];
    if (!viec) {
        return;
    }

    viec.xong = event.target.checked;
    dong.classList.toggle("done", viec.xong);
    capNhatChanTrang();
});

veDanhSach();
