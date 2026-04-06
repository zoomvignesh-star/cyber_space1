// script.js

// ===== Create "Toggle All Images" button dynamically =====
const buttonContainer = document.createElement("div");
buttonContainer.className = "toggle-all-container";

const toggleButton = document.createElement("button");
toggleButton.textContent = "Hide All Images"; // default text
buttonContainer.appendChild(toggleButton);

// Insert the button above the container
const container = document.querySelector(".container");
container.parentNode.insertBefore(buttonContainer, container);

// ===== Toggle Images Functionality =====
let visible = true;

toggleButton.addEventListener("click", () => {
    // Select all images inside cards
    const images = document.querySelectorAll(".card img");

    images.forEach(img => {
        // Toggle visibility
        if (visible) {
            img.style.display = "none";
        } else {
            img.style.display = "block";
        }
    });

    // Update button text
    visible = !visible;
    toggleButton.textContent = visible ? "Hide All Images" : "Show All Images";
});
