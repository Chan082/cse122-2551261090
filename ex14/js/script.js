// Bài 14 - Kết xuất 6 thẻ kỳ quan từ mảng đối tượng vào lưới CSS Grid
const wonders = [
    {
        name: "Vịnh Hạ Long",
        image: "images/1-vinh-ha-long.jpg",
        width: 514,
        height: 274,
        description: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh."
    },
    {
        name: "Hang Sơn Đoòng",
        image: "images/2-son-doong.jpg",
        width: 571,
        height: 299,
        description: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình."
    },
    {
        name: "Thác Bản Giốc",
        image: "images/3-thac-ban-gioc.jpg",
        width: 563,
        height: 301,
        description: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng."
    },
    {
        name: "Fansipan",
        image: "images/4-fansipan.jpg",
        width: 568,
        height: 299,
        description: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai."
    },
    {
        name: "Đồng bằng sông Cửu Long",
        image: "images/5-mekong.jpg",
        width: 570,
        height: 300,
        description: "Vựa lúa, miệt vườn sông nước trù phú miền Nam."
    },
    {
        name: "Động Phong Nha",
        image: "images/6-phong-nha.jpg",
        width: 571,
        height: 302,
        description: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới."
    }
];

const grid = document.querySelector(".wonders-grid");

// Tạo một thẻ <article> hoàn chỉnh từ dữ liệu của một kỳ quan
function createWonderCard(wonder, index) {
    const article = document.createElement("article");
    article.className = "wonder";

    const figure = document.createElement("figure");
    figure.className = "wonder-figure";
    figure.tabIndex = 0;
    figure.setAttribute("aria-label", "Ảnh " + wonder.name);

    const image = document.createElement("img");
    image.src = wonder.image;
    image.alt = wonder.name;
    image.width = wonder.width;
    image.height = wonder.height;
    image.loading = index < 3 ? "eager" : "lazy";
    image.decoding = "async";
    figure.appendChild(image);

    const info = document.createElement("div");
    info.className = "wonder-info";

    const title = document.createElement("h2");
    title.textContent = (index + 1) + ". " + wonder.name;

    const description = document.createElement("p");
    description.textContent = wonder.description;

    info.appendChild(title);
    info.appendChild(description);
    article.appendChild(figure);
    article.appendChild(info);
    return article;
}

// Duyệt mảng dữ liệu và gắn từng thẻ vào lưới
wonders.forEach(function (wonder, index) {
    grid.appendChild(createWonderCard(wonder, index));
});
