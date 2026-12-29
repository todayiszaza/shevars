
document.addEventListener("DOMContentLoaded", () => {

    const artworkGrid = document.getElementById("artworkGrid");

    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightboxImage");

    const closeButton = document.getElementById("lightboxClose");
    const prevButton = document.getElementById("lightboxPrev");
    const nextButton = document.getElementById("lightboxNext");

    const artworks = [
        ...Array.from(
            { length: 10 },
            (_, i) => `artworks/design-${i + 1}.jpg`
        ),

        ...Array.from(
            { length: 9 },
            (_, i) => `artworks/tg-${i + 1}.jpg`
        )
    ];

    let currentIndex = 0;

    // CREATE ARTWORKS

    artworks.forEach((src, index) => {

        const item = document.createElement("div");
        item.className = "artwork-item";

        const image = document.createElement("img");

        image.src = src;
        image.alt = "Artwork";
        image.loading = "lazy";
        image.decoding = "async";

        image.addEventListener("error", () => {
            item.remove();
            console.warn("Image not found:", src);
        });

        item.appendChild(image);

        item.addEventListener("click", () => {
            openLightbox(index);
        });

        artworkGrid.appendChild(item);

    });


    // OPEN LIGHTBOX

    function openLightbox(index) {

        currentIndex = index;

        lightboxImage.src = artworks[currentIndex];

        lightbox.classList.add("active");

        document.body.style.overflow = "hidden";

    }


    // CLOSE LIGHTBOX

    function closeLightbox() {

        lightbox.classList.remove("active");

        document.body.style.overflow = "";

        lightboxImage.src = "";

    }


    // NEXT IMAGE

    function nextImage() {

        currentIndex++;

        if (currentIndex >= artworks.length) {
            currentIndex = 0;
        }

        lightboxImage.src = artworks[currentIndex];

    }


    // PREVIOUS IMAGE

    function previousImage() {

        currentIndex--;

        if (currentIndex < 0) {
            currentIndex = artworks.length - 1;
        }

        lightboxImage.src = artworks[currentIndex];

    }


    // BUTTON EVENTS

    closeButton.addEventListener("click", closeLightbox);

    nextButton.addEventListener("click", nextImage);

    prevButton.addEventListener("click", previousImage);


    // CLICK OUTSIDE IMAGE TO CLOSE

    lightbox.addEventListener("click", (event) => {

        if (event.target === lightbox) {
            closeLightbox();
        }

    });


    // KEYBOARD CONTROLS

    document.addEventListener("keydown", (event) => {

        if (!lightbox.classList.contains("active")) {
            return;
        }

        if (event.key === "Escape") {
            closeLightbox();
        }

        if (event.key === "ArrowRight") {
            nextImage();
        }

        if (event.key === "ArrowLeft") {
            previousImage();
        }

    });


    // MOBILE SWIPE

    let touchStartX = 0;
    let touchEndX = 0;

    lightbox.addEventListener("touchstart", (event) => {

        touchStartX = event.changedTouches[0].screenX;

    }, { passive: true });


    lightbox.addEventListener("touchend", (event) => {

        touchEndX = event.changedTouches[0].screenX;

        const difference = touchStartX - touchEndX;

        if (Math.abs(difference) < 50) {
            return;
        }

        if (difference > 0) {
            nextImage();
        } else {
            previousImage();
        }

    }, { passive: true });


    // SCROLL REVEAL

    const revealElements = document.querySelectorAll(
        ".channel-card, .artwork-item, .section-heading, .works-heading"
    );

    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.08
    });


    revealElements.forEach((element) => {

        element.classList.add("reveal-item");

        observer.observe(element);

    });

});
