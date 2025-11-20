const open = document.getElementById("open");
const navmenu = document.getElementById("nav-menu");

open.addEventListener("click", () => {
  navmenu.classList.toggle("active");
});
