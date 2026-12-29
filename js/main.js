// ========================================
// RIGHT CHOICE INTEGRATED FARM
// MAIN JAVASCRIPT
// ========================================


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menu-toggle");

const navMenu = document.getElementById("nav-menu");


if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", function () {

        navMenu.classList.toggle("show");

        const isOpen = navMenu.classList.contains("show");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        const icon = menuToggle.querySelector("i");

        if (icon) {

            icon.classList.toggle("fa-bars", !isOpen);

            icon.classList.toggle("fa-xmark", isOpen);

        }

    });


    // CLOSE MENU WHEN A LINK IS CLICKED

    navMenu.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navMenu.classList.remove("show");

            menuToggle.setAttribute("aria-expanded", "false");

            const icon = menuToggle.querySelector("i");

            if (icon) {

                icon.classList.add("fa-bars");

                icon.classList.remove("fa-xmark");

            }

        });

    });


    // CLOSE MENU WHEN CLICKING OUTSIDE

    document.addEventListener("click", function (event) {

        if (
            !navMenu.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {

            navMenu.classList.remove("show");

            menuToggle.setAttribute("aria-expanded", "false");

            const icon = menuToggle.querySelector("i");

            if (icon) {

                icon.classList.add("fa-bars");

                icon.classList.remove("fa-xmark");

            }

        }

    });


    // CLOSE MENU WITH ESCAPE KEY

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            navMenu.classList.remove("show");

            menuToggle.setAttribute("aria-expanded", "false");

        }

    });

}


// ========================================
// AUTOMATIC COPYRIGHT YEAR
// ========================================

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


// ========================================
// SCROLL REVEAL ANIMATION
// ========================================

const revealElements = document.querySelectorAll(
    ".service-card, .why-card, .section-heading, .intro-content, .arc-content"
);

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(

        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("revealed");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );


    revealElements.forEach(function (element) {

        element.classList.add("reveal");

        revealObserver.observe(element);

    });

}


// ========================================
// CURRENT YEAR AND WEBSITE READY
// ========================================

console.log("Right Choice Integrated Farm website loaded successfully.");
