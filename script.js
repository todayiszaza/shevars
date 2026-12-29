
const artworkGrid = document.getElementById("artworkGrid");


// ARTWORK FILES

const artworks = [
    ...Array.from({ length: 10 }, (_, i) =>
        `artworks/design-${i + 1}.jpg`
    ),

    ...Array.from({ length: 9 }, (_, i) =>
        `artworks/tg-${i + 1}.jpg`
    )
];


// DISPLAY IMAGES

artworks.forEach((src, index) => {

    const card = document.createElement("div");
    card.className = "artwork-item";

    const image = document.createElement("img");

    image.src = src;
    image.alt = "Artwork";
    image.loading = "lazy";

    card.appendChild(image);

    card.addEventListener("click", () => {
        openLightbox(index);
    });

    artworkGrid.appendChild(card);

});


// LIGHTBOX

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");

const closeButton = document.getElementById("lightboxClose");
const previousButton = document.getElementById("lightboxPrev");
const nextButton = document.getElementById("lightboxNext");

let currentIndex = 0;


function openLightbox(index) {

    currentIndex = index;

    updateLightbox();

    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";

}


function updateLightbox() {

    lightboxImage.src = artworks[currentIndex];

}


function closeLightbox() {

    lightbox.classList.remove("active");
    document.body.style.overflow = "";

}


function nextArtwork() {

    currentIndex = (currentIndex + 1) % artworks.length;

    updateLightbox();

}


function previousArtwork() {

    currentIndex =
        (currentIndex - 1 + artworks.length) % artworks.length;

    updateLightbox();

}


closeButton.addEventListener("click", closeLightbox);

nextButton.addEventListener("click", nextArtwork);

previousButton.addEventListener("click", previousArtwork);


lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {
        closeLightbox();
    }

});


document.addEventListener("keydown", (event) => {

    if (!lightbox.classList.contains("active")) return;

    if (event.key === "Escape") {
        closeLightbox();
    }

    if (event.key === "ArrowRight") {
        nextArtwork();
    }

    if (event.key === "ArrowLeft") {
        previousArtwork();
    }

});


// SCROLL REVEAL

const revealElements = document.querySelectorAll(
    ".channel-card, .works-heading, .artwork-item, .contact-inner"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.1
});


revealElements.forEach((element) => {

    element.classList.add("reveal-item");

    observer.observe(element);

});
