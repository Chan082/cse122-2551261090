// Bài 16 - Danh sách việc cần làm: mảng trạng thái + DOM + localStorage + lọc
const formViec = document.getElementById("form-viec");
const oNhap = document.getElementById("o-nhap");
const loiNhap = document.getElementById("loi-nhap");
const danhSach = document.getElementById("danh-sach");
const chanTrang = document.getElementById("chan-trang");
const thongBaoTrong = document.getElementById("trong");
const nutLoc = Array.from(document.querySelectorAll(".nut-loc[data-loc]"));

const STORAGE_KEY = "cse122-ex16-viec";

const DU_LIEU_MAC_DINH = [
    { ten: "Hoàn thành bài tập Lập trình Web", xong: true },
    { ten: "Đọc chương HTML5 cơ bản", xong: true },
    { ten: "Làm bài tập CSS Grid", xong: false },
    { ten: "Quay video OBS nộp bài", xong: false }
];

let boLocHienTai = "tat-ca";

// Chỉ nhận dữ liệu hợp lệ từ localStorage; nếu không có thì dùng dữ liệu mẫu.
const taiDanhSach = () => {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) {
            return DU_LIEU_MAC_DINH.map((viec) => ({ ...viec }));
        }
        const data = JSON.parse(raw);
        if (!Array.isArray(data)) {
            return DU_LIEU_MAC_DINH.map((viec) => ({ ...viec }));
        }
        const hopLe = data
            .filter((item) => item && typeof item.ten === "string" && typeof item.xong === "boolean")
            .map((item) => ({ ten: item.ten, xong: item.xong }));
        // raw tồn tại nghĩa là người dùng đã từng lưu (kể cả danh sách rỗng).
        return hopLe;
    } catch (error) {
        return DU_LIEU_MAC_DINH.map((viec) => ({ ...viec }));
    }
};

let danhSachViec = taiDanhSach();

const luuDanhSach = () => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(danhSachViec));
    } catch (error) {
        // Bỏ qua nếu trình duyệt chặn localStorage.
    }
};

const locDanhSach = () => {
    if (boLocHienTai === "chua-xong") {
        return danhSachViec
            .map((viec, viTri) => ({ viec, viTri }))
            .filter((item) => !item.viec.xong);
    }
    if (boLocHienTai === "da-xong") {
        return danhSachViec
            .map((viec, viTri) => ({ viec, viTri }))
            .filter((item) => item.viec.xong);
    }
    return danhSachViec.map((viec, viTri) => ({ viec, viTri }));
};

const capNhatChanTrang = () => {
    const chuaXong = danhSachViec.filter((viec) => !viec.xong).length;
    chanTrang.textContent = `Còn ${chuaXong} việc chưa hoàn thành`;
};

const capNhatThongBaoTrong = (soLuongHienThi) => {
    const dangLoc = boLocHienTai !== "tat-ca";
    let thongDiep = "";
    if (danhSachViec.length === 0) {
        thongDiep = "Chưa có việc nào. Hãy thêm việc mới ở phía trên.";
    } else if (soLuongHienThi === 0 && dangLoc) {
        thongDiep = "Không có việc nào trong bộ lọc này.";
    }
    thongBaoTrong.textContent = thongDiep;
    thongBaoTrong.classList.toggle("hien", thongDiep !== "");
};

const taoDongViec = (item) => {
    const { viec, viTri } = item;
    const dong = document.createElement("li");
    dong.dataset.viTri = String(viTri);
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

const veDanhSach = () => {
    const hienThi = locDanhSach();
    danhSach.replaceChildren(...hienThi.map(taoDongViec));
    capNhatChanTrang();
    capNhatThongBaoTrong(hienThi.length);
};

const datBoLoc = (loc) => {
    boLocHienTai = loc;
    nutLoc.forEach((item) => {
        const dangChon = item.dataset.loc === boLocHienTai;
        item.classList.toggle("dang-chon", dangChon);
        item.setAttribute("aria-pressed", dangChon ? "true" : "false");
    });
};

const hienLoiNhap = (thongDiep) => {
    loiNhap.textContent = thongDiep;
    oNhap.classList.toggle("co-loi", thongDiep !== "");
};

const doiTrangThai = (viTri) => {
    const viec = danhSachViec[viTri];
    if (!viec) {
        return;
    }
    viec.xong = !viec.xong;
    luuDanhSach();
    veDanhSach();
};

formViec.addEventListener("submit", (event) => {
    event.preventDefault();
    const ten = oNhap.value.trim();
    if (ten === "") {
        hienLoiNhap("Vui lòng nhập tên việc cần làm trước khi thêm.");
        oNhap.focus();
        return;
    }

    danhSachViec.push({ ten, xong: false });
    luuDanhSach();
    // Đưa về "Tất cả" để việc vừa thêm luôn nhìn thấy.
    datBoLoc("tat-ca");
    oNhap.value = "";
    hienLoiNhap("");
    veDanhSach();
    oNhap.focus();
});

oNhap.addEventListener("input", () => {
    if (loiNhap.textContent !== "") {
        hienLoiNhap("");
    }
});

danhSach.addEventListener("click", (event) => {
    const dong = event.target.closest("li");
    if (!dong) {
        return;
    }
    const viTri = Number(dong.dataset.viTri);

    if (event.target.closest(".nut-xoa")) {
        danhSachViec.splice(viTri, 1);
        luuDanhSach();
        veDanhSach();
        return;
    }

    if (event.target.classList.contains("o-kiem")) {
        return;
    }
    doiTrangThai(viTri);
});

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
    luuDanhSach();
    veDanhSach();
});

nutLoc.forEach((nut) => {
    nut.addEventListener("click", () => {
        datBoLoc(nut.dataset.loc || "tat-ca");
        veDanhSach();
    });
});

veDanhSach();
