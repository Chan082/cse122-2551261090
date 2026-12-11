// Bài 16 - Ứng dụng quản lý danh sách việc cần làm (To-do List)
const addForm = document.getElementById("add-form");
const newTaskInput = document.getElementById("new-task");
const taskList = document.getElementById("task-list");
const taskSummary = document.getElementById("task-summary");

// Cập nhật dòng thống kê "Còn X việc chưa hoàn thành"
function updateSummary() {
    const tasks = taskList.querySelectorAll(".task-item");
    let remaining = 0;

    tasks.forEach(function (task) {
        if (!task.classList.contains("is-done")) {
            remaining += 1;
        }
    });

    taskSummary.textContent = remaining === 0
        ? "Đã hoàn thành tất cả công việc!"
        : "Còn " + remaining + " việc chưa hoàn thành";
}

// Tạo một dòng công việc mới
function createTaskItem(name) {
    const item = document.createElement("li");
    item.className = "task-item";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-checkbox";
    checkbox.setAttribute("aria-label", "Đánh dấu hoàn thành: " + name);

    const nameEl = document.createElement("span");
    nameEl.className = "task-name";
    nameEl.textContent = name;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Xóa";

    item.appendChild(checkbox);
    item.appendChild(nameEl);
    item.appendChild(deleteButton);
    return item;
}

// Thêm việc mới khi gửi form (bấm nút Thêm hoặc nhấn Enter)
addForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = newTaskInput.value.trim();
    if (name === "") {
        newTaskInput.focus();
        return;
    }

    taskList.appendChild(createTaskItem(name));
    newTaskInput.value = "";
    newTaskInput.focus();
    updateSummary();
});

// Bật / tắt trạng thái hoàn thành và xóa công việc
taskList.addEventListener("click", function (event) {
    const item = event.target.closest(".task-item");
    if (!item) {
        return;
    }

    if (event.target.closest(".delete-button")) {
        item.remove();
        updateSummary();
        return;
    }

    // Bấm vào dòng hoặc vào ô vuông đều đổi trạng thái
    const checkbox = item.querySelector(".task-checkbox");
    if (event.target.classList.contains("task-checkbox")) {
        item.classList.toggle("is-done", checkbox.checked);
    } else {
        checkbox.checked = !checkbox.checked;
        item.classList.toggle("is-done", checkbox.checked);
    }
    updateSummary();
});

updateSummary();
