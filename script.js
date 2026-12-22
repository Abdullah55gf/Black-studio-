// BLACK STUDIO - Interactive Features

document.addEventListener("DOMContentLoaded", function () {

    // Smooth navigation
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", function (event) {
            const target = document.querySelector(this.getAttribute("href"));

            if (target) {
                event.preventDefault();
                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

    // Reveal sections when scrolling
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, {
        threshold: 0.15
    });

    document.querySelectorAll("section, .service").forEach(element => {
        element.classList.add("reveal");
        observer.observe(element);
    });

    // Welcome message
    console.log("BLACK STUDIO is ready!");
});
