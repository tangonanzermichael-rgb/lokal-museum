document.addEventListener("DOMContentLoaded", function () {

    console.log("Museum website loaded successfully!");

});const galleryCards = document.querySelectorAll(".gallery-card");

galleryCards.forEach(function (card) {
    const image = card.querySelector("img");
    if (!image) return;

    const button = document.createElement("button");
    button.className = "gallery-open";
    button.setAttribute("aria-label", "View larger: " + image.alt);

    image.before(button);
    button.appendChild(image);

    button.addEventListener("click", function () {
        const viewer = document.createElement("dialog");
        viewer.className = "photo-viewer";

        const closeButton = document.createElement("button");
        closeButton.textContent = "Close";
        closeButton.className = "photo-close";

        const largeImage = image.cloneNode(true);

        viewer.appendChild(closeButton);
        viewer.appendChild(largeImage);
        document.body.appendChild(viewer);

        closeButton.addEventListener("click", function () {
            viewer.close();
        });

        viewer.addEventListener("close", function () {
            viewer.remove();
            button.focus();
        });

        viewer.showModal();
    });
});const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.textContent = isOpen ? "✕" : "☰";
    });
}const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        document.getElementById("formStatus").textContent =
            "Form submitted successfully (Demo only).";

        contactForm.reset();

    });

}// Gallery Search

const gallerySearch = document.getElementById("gallerySearch");

if (gallerySearch) {

    gallerySearch.addEventListener("input", function () {

        const keyword = gallerySearch.value.toLowerCase().trim();
        const cards = document.querySelectorAll(".gallery-card");

        let found = 0;

        cards.forEach(function (card) {

            const title = card.querySelector("h3")
                .textContent.toLowerCase();

            const match = title.includes(keyword);

            card.hidden = !match;

            if (match) {
                found++;
            }
        });

        document.getElementById("searchStatus").textContent =
            found === 0
                ? "No photos found."
                : found + " photo(s) found.";
    });
}// Active Navigation Link

// Active Navigation Link

const currentPage = window.location.pathname.split("/").pop();

document.querySelectorAll(".nav-links a").forEach(link => {

    if (link.getAttribute("href") === currentPage) {
        link.classList.add("active");
    }

    if (currentPage === "" &&
        link.getAttribute("href") === "index.html") {
        link.classList.add("active");
    }

});// Back to Top Button
{
    const topButton = document.createElement("button");

    topButton.id = "backToTop";
    topButton.textContent = "↑";
    topButton.title = "Back to Top";
    topButton.setAttribute("aria-label", "Back to Top");

    document.body.appendChild(topButton);

    window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
            topButton.style.display = "block";
        } else {
            topButton.style.display = "none";
        }
    });

    topButton.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}