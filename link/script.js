const aviso = document.getElementById("aviso");
let timer;

document.querySelectorAll(".link").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    aviso.textContent = link.dataset.rotulo + ": aqui vai o seu link";
    aviso.classList.add("on");
    clearTimeout(timer);
    timer = setTimeout(() => aviso.classList.remove("on"), 1800);
  });
});
