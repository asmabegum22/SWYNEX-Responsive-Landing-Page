
// Select the navigation menu and button
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

// Open or close the mobile navigation menu
menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuBtn.setAttribute("aria-expanded", isOpen);
    menuBtn.textContent = isOpen ? "✕" : "☰";
});

// Close the menu when a navigation link is clicked
navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");

        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.textContent = "☰";
    });
});

// Display a welcome message in the browser console
console.log("Welcome to Wanderly! Explore the world.");
