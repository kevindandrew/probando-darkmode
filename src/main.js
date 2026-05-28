/* ----AQUI SELECCIONAMOS LOS ELEMENTOS HTML-- */
let todo = document.querySelector("#todo");
let botoncito = document.querySelector("#input");
/* ----------------------------------------------- */
console.log(botoncito);
botoncito.addEventListener("change", function () {
  todo.classList.toggle("dark");
});
