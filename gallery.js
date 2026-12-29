
// ==========================================
// GALLERY PAGE JAVASCRIPT
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // ================= GET HTML ELEMENTS =================

    const filterButtons =
        document.querySelectorAll(".gal-filter");

    const galleryCards =
        Array.from(document.querySelectorAll(".gal-card"));

    const photoCount =
        document.getElementById("galPhotoCount");

    const totalPhotos =
        document.getElementById("galTotalPhotos");


    // ================= LIGHTBOX ELEMENTS =================

    const lightbox =
        document.getElementById("galLightbox");

    const lightboxImage =
        document.getElementById("galLightboxImage");

    const lightboxTitle =
        document.getElementById("galLightboxTitle");

    const lightboxDescription =
        document.getElementById("galLightboxDescription");

    const lightboxCounter =
        document.getElementById("galLightboxCounter");

    const closeButton =
        document.getElementById("galClose");

    const prevButton =
        document.getElementById("galPrev");

    const nextButton =
        document.getElementById("galNext");


    // ================= SAFETY CHECK =================

    if (!lightbox || galleryCards.length === 0) {
        return;
    }


    // ================= GALLERY VARIABLES =================

    let visibleCards = [...galleryCards];

    let currentIndex = 0;

    let lastFocusedButton = null;


    // ================= UPDATE PHOTO COUNT =================

    function updatePhotoCount() {

        const count = visibleCards.length;

        photoCount.textContent =
            "Showing " + count +
            (count === 1 ? " photograph" : " photographs");

        totalPhotos.textContent =
            String(galleryCards.length).padStart(2, "0");

    }

    updatePhotoCount();


    // ================= CATEGORY FILTERS =================

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedCategory =
                button.dataset.filter;


            // Remove active class from all buttons

            filterButtons.forEach(function (item) {

                item.classList.remove("active");

                item.setAttribute("aria-pressed", "false");

            });


            // Activate selected button

            button.classList.add("active");

            button.setAttribute("aria-pressed", "true");


            // Show matching photographs

            galleryCards.forEach(function (card) {

                const cardCategory =
                    card.dataset.category;

                const shouldShow =
                    selectedCategory === "all" ||
                    cardCategory === selectedCategory;

                card.hidden = !shouldShow;

            });


            // Update visible photographs

            visibleCards = galleryCards.filter(
                function (card) {

                    return !card.hidden;

                }
            );


            // Update photo counter

            updatePhotoCount();

        });

    });


    // ================= DISPLAY LIGHTBOX PHOTO =================

    function displayPhoto(index) {

        if (visibleCards.length === 0) {
            return;
        }


        // Allow photographs to loop continuously

        currentIndex =
            (index + visibleCards.length) %
            visibleCards.length;


        const selectedCard =
            visibleCards[currentIndex];

        const selectedImage =
            selectedCard.querySelector("img");

        const selectedTitle =
            selectedCard.querySelector("h3");

        const selectedDescription =
            selectedCard.querySelector(
                ".gal-card-content > span"
            );


        // Update enlarged image

        lightboxImage.src = selectedImage.src;

        lightboxImage.alt = selectedImage.alt;


        // Update photo information

        lightboxTitle.textContent =
            selectedTitle.textContent.trim();

        lightboxDescription.textContent =
            selectedDescription.textContent.trim();


        // Update photograph counter

        lightboxCounter.textContent =
            (currentIndex + 1) +
            " / " +
            visibleCards.length;


        // Disable navigation if only one photo is visible

        prevButton.disabled =
            visibleCards.length <= 1;

        nextButton.disabled =
            visibleCards.length <= 1;

    }


    // ================= OPEN LIGHTBOX =================

    galleryCards.forEach(function (card) {

        const imageButton =
            card.querySelector(".gal-image-button");

        imageButton.addEventListener("click", function () {

            lastFocusedButton = imageButton;

            const selectedIndex =
                visibleCards.indexOf(card);

            displayPhoto(selectedIndex);

            lightbox.showModal();

            document.body.classList.add("gal-no-scroll");

            closeButton.focus();

        });

    });


    // ================= CLOSE LIGHTBOX =================

    closeButton.addEventListener("click", function () {

        lightbox.close();

    });


    // Restore page scrolling and keyboard focus

    lightbox.addEventListener("close", function () {

        document.body.classList.remove("gal-no-scroll");

        if (lastFocusedButton) {

            lastFocusedButton.focus();

        }

    });


    // ================= PREVIOUS PHOTO =================

    prevButton.addEventListener("click", function () {

        displayPhoto(currentIndex - 1);

    });


    // ================= NEXT PHOTO =================

    nextButton.addEventListener("click", function () {

        displayPhoto(currentIndex + 1);

    });


    // ================= KEYBOARD CONTROLS =================

    lightbox.addEventListener("keydown", function (event) {

        if (event.key === "ArrowLeft") {

            event.preventDefault();

            displayPhoto(currentIndex - 1);

        }

        if (event.key === "ArrowRight") {

            event.preventDefault();

            displayPhoto(currentIndex + 1);

        }

        // Escape closes the native dialog automatically.

    });


    // ================= CLICK OUTSIDE TO CLOSE =================

    lightbox.addEventListener("click", function (event) {

        if (event.target === lightbox) {

            lightbox.close();

        }

    });


    // ================= TOUCH SWIPE SUPPORT =================

    let touchStartX = 0;

    let touchEndX = 0;


    lightboxImage.addEventListener(
        "touchstart",
        function (event) {

            touchStartX =
                event.changedTouches[0].screenX;

        },
        { passive: true }
    );


    lightboxImage.addEventListener(
        "touchend",
        function (event) {

            touchEndX =
                event.changedTouches[0].screenX;

            const swipeDistance =
                touchStartX - touchEndX;


            // Swipe left to next photo

            if (swipeDistance > 60) {

                displayPhoto(currentIndex + 1);

            }


            // Swipe right to previous photo

            if (swipeDistance < -60) {

                displayPhoto(currentIndex - 1);

            }

        },
        { passive: true }
    );


    // ================= COMPLETED =================

    console.log("Gallery loaded successfully.");

});
