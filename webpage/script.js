// JavaScript: สิ่งที่เกิดขึ้นตอนกด

let homework = [
  "อ่านหนังสือภาษาไทยหน้า 10-15",
  "ทำโจทย์คณิตศาสตร์ข้อ 1-5",
  "เขียนรายงานวิทยาศาสตร์"
];

const input = document.getElementById("homeworkInput");
const addButton = document.getElementById("addButton");
const list = document.getElementById("homeworkList");

function showItems() {
  list.innerHTML = "";
  homework.forEach((item, index) => {
    const li = document.createElement("li");

    const text = document.createElement("span");
    text.textContent = item;
    li.appendChild(text);

    const editButton = document.createElement("button");
    editButton.textContent = "แก้ไข";
    editButton.className = "item-button";
    editButton.addEventListener("click", () => {
      const newText = prompt("แก้ไขการบ้าน", item);
      if (newText === null) return;
      const trimmed = newText.trim();
      if (trimmed === "") return;
      homework[index] = trimmed;
      showItems();
    });
    li.appendChild(editButton);

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "ลบ";
    deleteButton.className = "item-button delete";
    deleteButton.addEventListener("click", () => {
      homework.splice(index, 1);
      showItems();
    });
    li.appendChild(deleteButton);

    list.appendChild(li);
  });
}

showItems();

addButton.addEventListener("click", () => {
  const text = input.value.trim();
  if (text === "") return;
  homework.push(text);
  input.value = "";
  showItems();
});
