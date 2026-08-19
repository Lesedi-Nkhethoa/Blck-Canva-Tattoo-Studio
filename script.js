document.addEventListener("DOMContentLoaded", () => {
    const hamburger = document.querySelector(".hamburger");
    const mobileMenu = document.querySelector(".mobile-menu");
    const mobileLinks = document.querySelectorAll(".mobile-menu a");
    const navbar = document.querySelector(".navbar");
    const navLinks = document.querySelectorAll(".nav-links a");
    const backToTop = document.querySelector(".back-to-top");

    // Toggle Mobile Navigation Menu
    hamburger.addEventListener("click", () => {
        mobileMenu.classList.toggle("active");

        // Toggle Icon state between bars and X
        const icon = hamburger.querySelector("i");
        if (mobileMenu.classList.contains("active")) {
            icon.classList.remove("fa-bars");
            icon.classList.add("fa-times");
        } else {
            icon.classList.remove("fa-times");
            icon.classList.add("fa-bars");
        }
    });

    // Close menu when clicking a link
    mobileLinks.forEach(link => {
        link.addEventListener("click", () => {
            mobileMenu.classList.remove("active");
            const icon = hamburger.querySelector("i");
            icon.classList.remove("fa-times");
            icon.classList.add("fa-bars");
        });
    });

    // Navbar shrink + shadow on scroll, plus back-to-top visibility
    const onScroll = () => {
        const scrolled = window.scrollY > 40;
        navbar.classList.toggle("scrolled", scrolled);
        if (backToTop) backToTop.classList.toggle("visible", window.scrollY > 500);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Back to top button
    if (backToTop) {
        backToTop.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    // Scroll-triggered reveal animations
    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15, rootMargin: "0px 0px -60px 0px" });

        revealEls.forEach(el => revealObserver.observe(el));
    } else {
        // Fallback: show everything immediately
        revealEls.forEach(el => el.classList.add("is-visible"));
    }

    // Stagger index for gallery-style groups
    document.querySelectorAll("[data-stagger-group]").forEach(group => {
        group.querySelectorAll(".reveal-stagger").forEach((el, i) => {
            el.style.setProperty("--stagger-index", i);
        });
    });

    // Highlight active nav link based on section in view
    const sections = document.querySelectorAll("section[id]");
    if ("IntersectionObserver" in window && sections.length) {
        const navObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute("id");
                    navLinks.forEach(link => {
                        link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
                    });
                }
            });
        }, { threshold: 0.5 });

        sections.forEach(section => navObserver.observe(section));
    }

    // Booking form: sends the request straight to your inbox via EmailJS
    const bookingForm = document.querySelector(".booking-container form");
    if (bookingForm) {
        bookingForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const btn = bookingForm.querySelector(".btn-submit");
            const originalText = btn.textContent;
            btn.textContent = "Sending...";
            btn.style.pointerEvents = "none";

            // Replace YOUR_SERVICE_ID and YOUR_TEMPLATE_ID with the values from your EmailJS dashboard
            emailjs.sendForm("service_cmc64ug", "template_8tzr7ad", bookingForm)
                .then(() => {
                    btn.textContent = "Request Sent ✓";
                    setTimeout(() => {
                        btn.textContent = originalText;
                        btn.style.pointerEvents = "auto";
                        bookingForm.reset();
                    }, 2200);
                })
                .catch((err) => {
                    console.error("EmailJS error:", err);
                    btn.textContent = "Failed — Try Again";
                    btn.style.pointerEvents = "auto";
                    setTimeout(() => {
                        btn.textContent = originalText;
                    }, 2500);
                });
        });
    }
});
