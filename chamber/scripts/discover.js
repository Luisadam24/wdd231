// Footer dates
document.querySelector("#current-year").textContent = new Date().getFullYear();
document.querySelector("#last-modified").textContent = document.lastModified;
import { attractions } from "../data/attractions.json" with {type: "json"};

// Discover elements
const discoverContainer = document.querySelector("#discover-container");

// Display attractions
function displayAttractions() {
    discoverContainer.innerHTML = "";

    attractions.forEach((attraction, index) => {
        const card = document.createElement("article");
        card.classList.add("discover-card");

        card.innerHTML = `
            <h2>${attraction.name}</h2>
            <figure>
                <img
                    src="images/${attraction.image}"
                    alt="${attraction.name}"
                    width="300"
                    height="200"
                    loading="${index < 2 ? "eager" : "lazy"}"
                >
            </figure>
            <address>${attraction.address}</address>
            <p class="attraction-description">${attraction.description}</p>
            <div class="extra-details" hidden>
                <p>${attraction.details}</p>
            </div>

            <button class="learn-more" type="button"
                aria-expanded="false">
                Learn More
            </button>
        `;

        discoverContainer.appendChild(card);
    });
}
// Learn More buttons
discoverContainer.addEventListener("click", (event) => {
    if (event.target.classList.contains("learn-more")) {
        const button = event.target;
        const card = button.closest(".discover-card");
        const details = card.querySelector(".extra-details");
        const isExpanded = button.getAttribute("aria-expanded") === "true";
        details.hidden = isExpanded;
        button.setAttribute("aria-expanded", String(!isExpanded));
        button.textContent = isExpanded ? "Learn More" : "Show Less";
    }
});
// Visitor information using localStorage
function displayVisitMessage() {
    const visitMessage = document.querySelector("#visit-message");
    const currentVisit = Date.now();

    const lastVisit = localStorage.getItem("discoverLastVisit");

    if (!lastVisit) {
        visitMessage.textContent = "Welcome! Let us know if you have any questions.";
    } else {
        const timeDifference = currentVisit - Number(lastVisit);
        const oneDay = 1000 * 60 * 60 * 24;

        if (timeDifference < 0) {
            visitMessage.textContent = "Welcome! Let us know if you have any questions.";
        } else if (timeDifference < oneDay) {
            visitMessage.textContent = "Back so soon! Awesome!";
        } else {
            const days = Math.floor(timeDifference / oneDay);
            const dayText = days === 1 ? "day" : "days";

            visitMessage.textContent = `You last visited ${days} ${dayText} ago.`;
        }
    }

    localStorage.setItem("discoverLastVisit", currentVisit);
}
// Mobile navigation
const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#navigation");
menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("show");

    menuButton.classList.toggle("show", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
});
// Dark mode
const themeButton = document.querySelector("#theme-button");
themeButton.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark-mode");

    themeButton.setAttribute("aria-pressed", String(isDark));
});
// Load page content
displayAttractions();
displayVisitMessage();
