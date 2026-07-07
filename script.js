const taskList = document.querySelector("[data-task-list]");
const taskStatus = document.querySelector("[data-task-status]");

if (taskList && taskStatus) {
    const boxes = [...taskList.querySelectorAll("input[type='checkbox']")];

    const updateStatus = () => {
        const complete = boxes.filter((box) => box.checked).length;
        taskStatus.textContent = `${complete} tasks complete`;
    };

    boxes.forEach((box) => box.addEventListener("change", updateStatus));
    updateStatus();
}
