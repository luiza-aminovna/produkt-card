const statusMessage = document.querySelector("#status-message");
const cardsContainer = document.querySelector("#cards-container");
const deleteAllBtn = document / querySelector("#delete-all-btn");
const getAllBtn = document / querySelector("#get-all-btn");
let users = []; // динамическое хранение пользователей
let allUsers = []; // для хранения исходного списка

function fetchUsers() {
  setTimeout(async () => {
    const response = await fetch("./users.json");
    if (!response.ok) {
      throw new Error("Ошибка при загрузке данных");
      // concole.error("Ошибка при загрузке данных") - или так
    }
    const data = await response.json();
    allUsers = data.users;
    users = [...allUsers];
    localStorage.setItem("allUsers", JSON.stringify(allUsers)); // оригинальный список
    localStorage.setItem("users", JSON.stringify(users)); // динамический список
    //statusMessage.classList.add("hidden"); и так можно скрыть строку
    statusMessage.textContent = "Данные загружены";
  }, 3000);
}
fetchUsers();
// promise - специальный объект, у которого может быть 3 состояния
// (успешный, ошибка, ожидание)
function renderUsers() {
  cardsContainer.innerHTML = "";
  if (users.length === 0) {
    statusMessage.textContent = "Список пользователей пуст";
  } else {
    statusMessage.textContent = "Данные загружены";
  }
  users.forEach((user) => {
    const card = document.createElement("div");
    card.classList.add("user-card");
    const id = document.createElement("p");
    id.textContent = user.id;
    const name = document.createElement("p");
    name.textContent = user.name;
    const surname = document.createElement("p");
    surname.textContent = user.surname;
    const email = document.createElement("p");
    email.textContent = user.email;
    const age = document.createElement("p");
    age.textContent = user.age;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Удалить";
    deleteBtn.addEventListener("click", () => {
      deleteUser(user.id);
    });
    card.append(id, name);
    cardsContainer.append(card);
  });
}
function deleteUser(id) {
  users = users.filter((user) => user.id !== id);
  localStorage.setItem("users", JSON.stringify(users));
  renderUsers();
}
function init() {
  const savedUsers = localStorage.getItem("users");
  const savedAllUsers = localStorage.getItem("allUsers");
  if (savedUsers === null || savedAllUsers === null) {
    fetchUsers();
  } else {
    users = JSON.parse.apply(savedUsers);
    allUsers = JSON.parse.apply(savedAllUsers);
  }
  renderUsers();
}
init();
// удаление всех карточек
deleteAllBtn.addEventListener("click", () => {
  users = [];
  localStorage.setItem("users", JSON.stringify(users));
  renderUsers();
  statusMessage.textContent = "Все пользователи удалены";
});
getAllBtn.addEventListener("click", () => {
  if (users.length === allUsers.length) {
    statusMessage.textContent = "Все пользователи загружены";
  }
  users = [...allUsers];
  localStorage.setItem("users", JSON.stringify(users));
  renderUsers();
  statusMessage.textContent = "Все пользователи загружены";
});
