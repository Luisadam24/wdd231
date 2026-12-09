// footer dates
document.querySelector("#current-year").textContent = new Date().getFullYear();
document.querySelector("#last-modified").textContent = document.lastModified;
// Dark mode
const themeButton = document.querySelector("#theme-button");
// Check the saved theme
const savedTheme = localStorage.getItem("theme");
// Apply the saved theme when the page loads
if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeButton.setAttribute("aria-pressed", "true");
}
// Change and save the theme
themeButton.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark-mode");
    themeButton.setAttribute("aria-pressed", String(isDark));
    // Save the user's choice
    localStorage.setItem("theme", isDark ? "dark" : "light");
});
// Mobile navigation
const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#navigation");
menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("show");
    menuButton.classList.toggle("show", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
});
// Welcome modal
const welcomeDialog = document.querySelector("#welcome-dialog");
const closeDialog = document.querySelector("#close-dialog");
if (welcomeDialog && closeDialog) {
    welcomeDialog.showModal();
    closeDialog.addEventListener("click", () => { welcomeDialog.close();});
}