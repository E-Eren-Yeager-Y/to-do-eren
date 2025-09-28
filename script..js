 const btn = document.querySelector(".add-task");
  const formBox = document.querySelector(".add-task-2");
  const joinBtn = document.querySelector(".join-btn");
  const boxTasks = document.querySelector(".box-tasks");

  const titleInput = document.querySelector(".title-input");
  const infoInput = document.querySelector(".info-input");

  btn.addEventListener("click", () => {
    formBox.style.display = "flex";
  });

  joinBtn.addEventListener("click", () => {
    const title = titleInput.value.trim();
    const info = infoInput.value.trim();

    if (title && info) {
      const task = document.createElement("div");
      task.style.border = "1px solid gray";
      task.style.margin = "10px 0";
      task.style.padding = "10px";
      task.style.display = "flex";
      task.style.gap = "10px"
      task.style.color = "white"

      task.style.backgroundColor = "rgb(97, 255, 176)"


      task.innerHTML = `
        <strong>Title:</strong> ${title} <br>
        <strong>Info:</strong> ${info}
      `;

      boxTasks.appendChild(task);

      titleInput.value = "";
      infoInput.value = "";

      formBox.style.display = "none";
    } else {
      alert("Iltimos, hamma maydonni to'ldiring!");
    }
  });