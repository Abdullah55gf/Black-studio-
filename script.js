/* =========================================
   BLACK STUDIO | INTERACTIVE EXPERIENCE
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // 1. SMOOTH NAVIGATION

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");
            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });


    // 2. SCROLL REVEAL ANIMATION

    const revealElements = document.querySelectorAll(
        ".section-heading, .service, .work-card, .about-content, .about-mark, .contact-box"
    );

    const motionPreference = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    if ("IntersectionObserver" in window && !motionPreference.matches) {

        revealElements.forEach(element => {
            element.classList.add("reveal");
        });

        const revealObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        revealObserver.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }
        );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    }


    // 3. SERVICE CARD INTERACTIONS

    const serviceCards = document.querySelectorAll(".service");

    serviceCards.forEach(card => {

        card.addEventListener("mouseenter", () => {
            card.classList.add("active-card");
        });

        card.addEventListener("mouseleave", () => {
            card.classList.remove("active-card");
        });

    });


    // 4. WORK CARD INTERACTIONS

    const workCards = document.querySelectorAll(".work-card");

    workCards.forEach(card => {

        card.addEventListener("mouseenter", () => {
            card.classList.add("work-active");
        });

        card.addEventListener("mouseleave", () => {
            card.classList.remove("work-active");
        });

    });


    // 5. ACTIVE NAVIGATION LINK

    const sections = document.querySelectorAll(
        "main[id], section[id]"
    );

    const navLinks = document.querySelectorAll(
        'nav a[href^="#"]'
    );

    if ("IntersectionObserver" in window) {

        const navigationObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) return;

                    navLinks.forEach(link => {

                        const isActive =
                            link.getAttribute("href") ===
                            "#" + entry.target.id;

                        if (isActive) {
                            link.setAttribute("aria-current", "location");
                        } else {
                            link.removeAttribute("aria-current");
                        }

                    });

                });

            },
            {
                threshold: 0.35
            }
        );

        sections.forEach(section => {
            navigationObserver.observe(section);
        });

    }


    // 6. FOOTER YEAR

    const footerYear = document.querySelector("footer small");

    if (footerYear) {

        footerYear.textContent =
            footerYear.textContent.replace(
                "2026",
                new Date().getFullYear()
            );

    }


    // 7. PROJECT READY

    console.log(
        "%c BLACK STUDIO ",
        "background:#c5a45d;color:#080808;padding:8px;font-weight:bold;"
    );

    console.log("Website successfully initialized.");

});
