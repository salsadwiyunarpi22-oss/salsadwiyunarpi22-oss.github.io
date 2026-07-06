/* ===========================================
   SALSA PORTFOLIO
   script.js FINAL
   Part 1
=========================================== */

/* ===========================================
        SPLASH SCREEN
=========================================== */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if (loader) {

        setTimeout(() => {

            loader.classList.add("hide");

        }, 1800);

    }

});

/* ===========================================
        MOBILE MENU
=========================================== */

const menuBtn = document.querySelector(".menu-btn");
const navMenu = document.querySelector(".nav-menu");

if (menuBtn && navMenu) {

    menuBtn.addEventListener("click", () => {

        navMenu.classList.toggle("show");

    });

}

/* ===========================================
        STICKY HEADER
=========================================== */

const header = document.querySelector("header");

if (header) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 60) {

            header.classList.add("sticky");

        } else {

            header.classList.remove("sticky");

        }

    });

}

/* ===========================================
        ACTIVE NAVIGATION
=========================================== */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-menu a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

/* ===========================================
        SMOOTH SCROLL
=========================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

        if (navMenu) {

            navMenu.classList.remove("show");

        }

    });

});

/* ===========================================
        SCROLL REVEAL
=========================================== */

const reveals = document.querySelectorAll(

    ".section-title, .hero-text, .hero-image, .about-container, .exp-card, .project-card, .gallery-grid img, .competition-card, .contact"

);

function reveal() {

    reveals.forEach(item => {

        const top = item.getBoundingClientRect().top;

        const windowHeight = window.innerHeight;

        if (top < windowHeight - 80) {

            item.classList.add("show");

        }

    });

}

window.addEventListener("scroll", reveal);

reveal();

/* ===========================================
        COUNTER
=========================================== */

const stats = document.querySelector(".stats");
const counters = document.querySelectorAll(".stat-box h2");

let counterStarted = false;

if (stats) {

    window.addEventListener("scroll", () => {

        const statsTop = stats.offsetTop;

        if (window.scrollY > statsTop - 500 && !counterStarted) {

            counterStarted = true;

            counters.forEach(counter => {

                const target = parseInt(counter.innerText);

                let current = 0;

                const increment = target / 80;

                function update() {

                    current += increment;

                    if (current < target) {

                        counter.innerText = Math.floor(current) + "+";

                        requestAnimationFrame(update);

                    } else {

                        counter.innerText = target + "+";

                    }

                }

                update();

            });

        }

    });

}

/* ===========================================
        EXPERIENCE FILTER
=========================================== */

const filterButtons = document.querySelectorAll(".filter-btn");
const experienceCategories = document.querySelectorAll(".experience-category");

if (filterButtons.length > 0) {

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            filterButtons.forEach(btn => {

                btn.classList.remove("active");

            });

            button.classList.add("active");

            const filter = button.dataset.filter;

            experienceCategories.forEach(category => {

                if (category.classList.contains(filter)) {

                    category.classList.add("active");

                } else {

                    category.classList.remove("active");

                }

            });

        });

    });

}

/* ===========================================
        EXPERIENCE MODAL
=========================================== */

const modal = document.getElementById("experienceModal");
const modalImage = document.getElementById("modal-image");
const modalTitle = document.getElementById("modal-title");
const modalPosition = document.getElementById("modal-position");
const modalYear = document.getElementById("modal-year");
const modalDescription = document.getElementById("modal-description");
const modalList = document.getElementById("modal-list");
const modalGallery = document.getElementById("modal-gallery");
const closeModal = document.querySelector(".close-modal");

const modalButtons = document.querySelectorAll(".open-modal");

/* ===========================================
        RESPONSIBILITIES
=========================================== */

const responsibilities = {

    "Chairperson": [
        "Lead organizational programs and strategic planning.",
        "Coordinate all divisions and members.",
        "Build collaboration with internal and external partners.",
        "Represent AUBMO in official meetings.",
        "Monitor organizational performance.",
        "Develop innovation for scholarship students."
    ],

    "Community Service Staff": [
        "Plan community empowerment programs.",
        "Coordinate educational campaigns.",
        "Work with local communities.",
        "Prepare activity reports.",
        "Evaluate program implementation."
    ],

    "PKM Division Staff": [
        "Assist PKM mentoring sessions.",
        "Support proposal preparation.",
        "Organize innovation workshops.",
        "Guide student teams."
    ],

    "Career Preparation Staff": [
        "Organize career seminars.",
        "Coordinate mentoring sessions.",
        "Prepare professional development programs.",
        "Support student career readiness."
    ],

    "Committee": [
        "Organize university events.",
        "Coordinate logistics and documentation.",
        "Support event execution.",
        "Collaborate with committee members."
    ],

    "Master of Ceremony": [
        "Host academic and student events.",
        "Prepare event rundown.",
        "Coordinate with speakers.",
        "Maintain audience engagement."
    ],

    "Volunteer": [
        "Participate in community service.",
        "Support health promotion.",
        "Assist educational activities.",
        "Collaborate with volunteers."
    ]

};
/* ===========================================
        PHOTO GALLERY
=========================================== */

const galleries = {

    "Chairperson": [
        "assets/gallery/aubmo/1.jpeg",
        "assets/gallery/aubmo/2.jpeg",
        "assets/gallery/aubmo/3.jpeg",
        "assets/gallery/aubmo/4.jpeg",
        "assets/gallery/aubmo/5.jpeg",
        "assets/gallery/aubmo/6.jpeg",
        "assets/gallery/aubmo/7.jpeg",
        "assets/gallery/aubmo/8.jpeg"
    ],

    "Community Service Staff": [
        "assets/gallery/pengmas/aubmo-pengmas.jpeg"
    ],

    "PKM Division Staff": [
        "assets/gallery/garuda/garuda.jpeg"
    ],

    "Career Preparation Staff": [
        "assets/gallery/bpha/bpha.jpeg"
    ],

    "Committee": [
        "assets/gallery/committee/committee.jpeg"
    ],

    "Master of Ceremony": [
        "assets/gallery/mc/mc.jpeg"
    ],

    "Volunteer": [
        "assets/gallery/volunteer/volunteer.jpeg"
    ]

};

/* ===========================================
        OPEN EXPERIENCE MODAL
=========================================== */

if (modal && modalButtons.length > 0) {

    modalButtons.forEach(button => {

        button.addEventListener("click", () => {

            modal.style.display = "flex";
            document.body.style.overflow = "hidden";

            modalImage.src = button.dataset.image;
            modalTitle.textContent = button.dataset.title;
            modalPosition.textContent = button.dataset.position;
            modalYear.textContent = button.dataset.year;
            modalDescription.textContent = button.dataset.description;

            /* Responsibilities */

            modalList.innerHTML = "";

            const list = responsibilities[button.dataset.title] || [];

            list.forEach(item => {

                const li = document.createElement("li");
                li.textContent = item;
                modalList.appendChild(li);

            });

            /* Gallery */

            if (modalGallery) {

                modalGallery.innerHTML = "";

                const photos = galleries[button.dataset.title] || [];

                photos.forEach(photo => {

                    const img = document.createElement("img");

                    img.src = photo;
                    img.alt = "Activity";

                    img.addEventListener("click", () => {

                        lightbox.classList.add("show");
                        lightboxImg.src = photo;

                    });

                    modalGallery.appendChild(img);

                });

            }

        });

    });

}

/* ===========================================
        CLOSE EXPERIENCE MODAL
=========================================== */

if (closeModal) {

    closeModal.addEventListener("click", () => {

        modal.style.display = "none";
        document.body.style.overflow = "auto";

    });

}

window.addEventListener("click", (e) => {

    if (e.target === modal) {

        modal.style.display = "none";
        document.body.style.overflow = "auto";

    }

});

/* ===========================================
        GALLERY LIGHTBOX
=========================================== */

const galleryImages = document.querySelectorAll(".gallery-grid img");
const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.querySelector(".lightbox-img");
const closeLightbox = document.querySelector(".close-lightbox");

if (lightbox && lightboxImg && closeLightbox) {

    galleryImages.forEach(image => {

        image.addEventListener("click", () => {

            lightbox.classList.add("show");
            lightboxImg.src = image.src;

            document.body.style.overflow = "hidden";

        });

    });

    closeLightbox.addEventListener("click", () => {

        lightbox.classList.remove("show");
        document.body.style.overflow = "auto";

    });

    lightbox.addEventListener("click", (e) => {

        if (e.target === lightbox) {

            lightbox.classList.remove("show");
            document.body.style.overflow = "auto";

        }

    });

}
/* ===========================================
        TYPING EFFECT
=========================================== */

const typing = document.querySelector(".typing");

if (typing) {

    const words = [
        "Learn",
        "Lead",
        "Create",
        "Inspire"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {

        const currentWord = words[wordIndex];

        if (!deleting) {

            typing.textContent = currentWord.substring(0, charIndex++);

            if (charIndex > currentWord.length) {

                deleting = true;

                setTimeout(typeEffect, 1200);

                return;

            }

        } else {

            typing.textContent = currentWord.substring(0, charIndex--);

            if (charIndex < 0) {

                deleting = false;

                wordIndex++;

                if (wordIndex >= words.length) {

                    wordIndex = 0;

                }

            }

        }

        setTimeout(typeEffect, deleting ? 60 : 120);

    }

    typeEffect();

}

/* ===========================================
        HERO PARALLAX
=========================================== */

const heroImage = document.querySelector(".hero-image");

if (heroImage) {

    window.addEventListener("scroll", () => {

        const value = window.scrollY;

        heroImage.style.transform =
            `translateY(${value * 0.12}px)`;

    });

}

/* ===========================================
        BACK TO TOP
=========================================== */

const topBtn = document.getElementById("topBtn");

if (topBtn) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {

            topBtn.classList.add("show");

        } else {

            topBtn.classList.remove("show");

        }

    });

    topBtn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}

/* ===========================================
        ESC KEY
=========================================== */

document.addEventListener("keydown", (e) => {

    if (e.key === "Escape") {

        /* Close Modal */

        if (modal && modal.style.display === "flex") {

            modal.style.display = "none";

            document.body.style.overflow = "auto";

        }

        /* Close Lightbox */

        if (lightbox &&
            lightbox.classList.contains("show")) {

            lightbox.classList.remove("show");

            document.body.style.overflow = "auto";

        }

    }

});

/* ===========================================
        IMAGE FALLBACK
=========================================== */

document.querySelectorAll("img").forEach(img => {

    img.onerror = function () {

        this.src = "assets/profile/profil.jpeg";

    };

});

/* ===========================================
        PORTFOLIO READY
=========================================== */

console.log(
    "%c✨ Salsa Portfolio Loaded Successfully ✨",
    "color:#7C3AED;font-size:16px;font-weight:bold;"
);