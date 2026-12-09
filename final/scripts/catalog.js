// Footer dates
document.querySelector("#current-year").textContent = new Date().getFullYear();
document.querySelector("#last-modified").textContent = document.lastModified;
// Dark mode
const themeButton = document.querySelector("#theme-button");
themeButton.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark-mode");
    themeButton.setAttribute("aria-pressed", isDark);
});
// Mobile navigation
const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#navigation");

menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("show");
    menuButton.classList.toggle("show");
    menuButton.setAttribute("aria-expanded", isOpen);
});
// Grid and List view
const gridButton = document.querySelector("#grid-button");
const listButton = document.querySelector("#list-button");
gridButton.addEventListener("click", () => {
    jerseyContainer.classList.remove("jersey-list");
    jerseyContainer.classList.add("jersey-grid");
    gridButton.classList.add("selected");
    listButton.classList.remove("selected");
    gridButton.setAttribute("aria-pressed", "true");
    listButton.setAttribute("aria-pressed", "false");
});
listButton.addEventListener("click", () => {
    jerseyContainer.classList.remove("jersey-grid");
    jerseyContainer.classList.add("jersey-list");
    listButton.classList.add("selected");
    gridButton.classList.remove("selected");
    listButton.setAttribute("aria-pressed", "true");
    gridButton.setAttribute("aria-pressed", "false");
});
// Jersey catalog
const jerseyContainer = document.querySelector("#jersey-container");
// Get jerseys from the JSON file
async function getJerseys() {
    try {
        const response = await fetch("data/jerseys.json");
        if (!response.ok) {
            throw new Error("Could not load jerseys.");
        }
        const jerseys = await response.json();
        displayJerseys(jerseys);

    } catch (error) {
        console.log(error);
        jerseyContainer.innerHTML = "<p>Sorry, the jersey catalog could not load.</p>";
    }
}
// Display jerseys on the page
function displayJerseys(jerseys) {
    jerseyContainer.innerHTML = "";

    jerseys.forEach((jersey) => {
        const card = document.createElement("article");

        card.classList.add("jersey-card");

        card.innerHTML = `
            <img
                src="${jersey.image}"
                alt="${jersey.club} home jersey"
                width="500"
                height="500"
                loading="lazy"
            >

            <h2>${jersey.club}</h2>

            <p><strong>Country:</strong> ${jersey.country}</p>
            <p><strong>League:</strong> ${jersey.league}</p>
            <p><strong>Jersey:</strong> ${jersey.jersey}</p>
            <p><strong>Season:</strong> ${jersey.season}</p>
            <p><strong>Price:</strong> $${jersey.price}</p>
        `;

        jerseyContainer.appendChild(card);
    });
}
getJerseys();
