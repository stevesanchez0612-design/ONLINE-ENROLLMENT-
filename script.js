// Put your real portal link here, e.g. "https://your-portal-link"
const AIMS_URL = "";

const menuBtn = document.querySelector(".menu-btn");
const menu = document.getElementById("menu");
const searchBtn = document.querySelector(".search-btn");
const search = document.getElementById("search");
const message = document.getElementById("message");

menuBtn.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});

searchBtn.addEventListener("click", () => {
  search.hidden = !search.hidden;
  searchBtn.setAttribute("aria-expanded", !search.hidden);
  if (!search.hidden) search.focus();
});

search.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && search.value.trim()) {
    message.textContent = `Search is not connected yet. You searched for "${search.value.trim()}".`;
    message.scrollIntoView({ behavior: "smooth" });
  }
});