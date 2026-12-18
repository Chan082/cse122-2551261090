// Static data for menu sections
const SECTIONS = {
  html: {
    title: "Bài tập HTML cơ bản",
    description: "Thiết kế trang web có nội dung như sau:",
    lines: [
      { text: "Trung Tâm Tin học – ĐH KHTN", strong: true },
      { text: "Chào mừng các bạn đến với ngôn ngữ HTML", strong: false }
    ]
  },
  js: {
    title: "Bài tập Ngôn ngữ JavaScript",
    description: "Thiết kế trang web có nội dung như sau:",
    lines: [
      { text: "Trung Tâm Tin học – ĐH KHTN", strong: true },
      { text: "Chào mừng các bạn đến với ngôn ngữ JavaScript", strong: false }
    ]
  },
  jsobj: {
    title: "Các đối tượng trong JavaScript",
    description: "Thiết kế trang web có nội dung như sau:",
    lines: [
      { text: "Trung Tâm Tin học – ĐH KHTN", strong: true },
      { text: "Chào mừng các bạn đến với các đối tượng trong JavaScript", strong: false }
    ]
  },
  css: {
    title: "CSS và bố cục hiện đại",
    description: "Thiết kế trang web có nội dung như sau:",
    lines: [
      { text: "Trung Tâm Tin học – ĐH KHTN", strong: true },
      { text: "Chào mừng các bạn đến với CSS và bố cục hiện đại", strong: false }
    ]
  }
};

// Task banner actions (demo content)
const TASKS = {
  reverse: {
    description: "Ví dụ bài tập: Đảo chuỗi",
    lines: [
      { text: "Nhập vào một chuỗi và hiển thị chuỗi đảo ngược.", strong: false },
      { text: "Ví dụ: Hello → olleH", strong: true }
    ]
  },
  analyze: {
    description: "Ví dụ bài tập: Phân tích chuỗi",
    lines: [
      { text: "Phân tích chuỗi để đếm ký tự, từ hoặc ký tự xuất hiện.", strong: false },
      { text: "Kết quả hiển thị rõ ràng, dễ kiểm tra.", strong: true }
    ]
  },
  replace: {
    description: "Ví dụ bài tập: Tìm và thay thế",
    lines: [
      { text: "Tìm một chuỗi con và thay thế bằng chuỗi mới.", strong: false },
      { text: "Áp dụng xử lý chuỗi bằng JavaScript.", strong: true }
    ]
  }
};

const menuItems = Array.from(document.querySelectorAll(".menu-item"));
const taskLinks = Array.from(document.querySelectorAll(".task-link"));
const titleEl = document.getElementById("section-title");
const descEl = document.getElementById("card-heading");
const bodyEl = document.getElementById("card-body");

function renderCard(description, lines) {
  descEl.textContent = description;
  bodyEl.innerHTML = "";

  lines.forEach((line) => {
    const p = document.createElement("p");
    p.className = "center-line" + (line.strong ? " strong" : "");
    p.textContent = line.text;
    bodyEl.appendChild(p);
  });
}

function setActiveMenu(selectedButton) {
  menuItems.forEach((btn) => {
    const isActive = btn === selectedButton;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-current", isActive ? "true" : "false");
  });
}

function showSection(sectionKey) {
  const section = SECTIONS[sectionKey];
  if (!section) return;
  titleEl.textContent = section.title;
  renderCard(section.description, section.lines);
}

menuItems.forEach((button) => {
  button.setAttribute("aria-current", button.classList.contains("is-active") ? "true" : "false");
  button.addEventListener("click", () => {
    setActiveMenu(button);
    showSection(button.dataset.section);
  });
});

taskLinks.forEach((button) => {
  button.addEventListener("click", () => {
    const task = TASKS[button.dataset.task];
    if (!task) return;
    renderCard(task.description, task.lines);
  });
});
