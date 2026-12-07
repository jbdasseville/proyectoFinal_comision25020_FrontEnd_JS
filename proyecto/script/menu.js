const bar = document.getElementById("bar");
const close = document.getElementById("close");
const navbar = document.getElementById("navbar");

if (bar && navbar) {
  bar.addEventListener("click", (e) => {
    e.preventDefault();
    navbar.classList.add("active");
  });
}

if (close && navbar) {
  close.addEventListener("click", (e) => {
    e.preventDefault();
    navbar.classList.remove("active");
  });
}
