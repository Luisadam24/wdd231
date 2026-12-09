// footer dates
document.querySelector("#current-year").textContent = new Date().getFullYear();
document.querySelector("#last-modified").textContent = document.lastModified;
// Dark mode
const themeButton = document.querySelector("#theme-button");
themeButton.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark-mode");
    themeButton.setAttribute("aria-pressed", String(isDark));
});
// Mobile navigation
const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#navigation");

menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("show");
    menuButton.classList.toggle("show", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
});
