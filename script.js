
/* =========================================
   KAVIN S - PORTFOLIO INTERACTIONS
========================================= */

// 1. PAGE LOADER

window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.classList.add("hide");
    }, 900);
});


// 2. TYPING ANIMATION

const typingElement = document.getElementById("typing");

const words = [
    "Developer",
    "UI/UX Designer",
    "Technology Enthusiast",
    "Creative Thinker"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typingElement.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentWord.length) {
            deleting = true;
            setTimeout(typeEffect, 1300);
            return;
        }

    } else {

        typingElement.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }

    }

    setTimeout(typeEffect, deleting ? 45 : 85);
}

typeEffect();


// 3. MOBILE NAVIGATION

const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");

menuButton.addEventListener("click", () => {

    navLinks.classList.toggle("open");
    menuButton.classList.toggle("active");

    const isOpen = navLinks.classList.contains("open");

    menuButton.setAttribute("aria-expanded", isOpen);
});

navItems.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");
        menuButton.classList.remove("active");
        menuButton.setAttribute("aria-expanded", "false");

    });

});


// 4. NAVBAR SCROLL EFFECT

const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {

    navbar.classList.toggle("scrolled", window.scrollY > 50);

});


// 5. SCROLL PROGRESS

const scrollProgress = document.getElementById("scrollProgress");

function updateProgress() {

    const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress =
        scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;

    scrollProgress.style.width = progress + "%";
}

window.addEventListener("scroll", updateProgress);
updateProgress();


// 6. SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const parent = entry.target.parentElement;

            const siblings = [...parent.children].filter(
                element => element.classList.contains("reveal")
            );

            const index = siblings.indexOf(entry.target);

            entry.target.style.transitionDelay =
                `${Math.max(index, 0) * 100}ms`;

            entry.target.classList.add("active");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});


// 7. 3D PROFILE CARD EFFECT

const profileCard = document.getElementById("profileCard");

const heroVisual = document.querySelector(".hero-visual");

if (profileCard && heroVisual) {

    heroVisual.addEventListener("mousemove", (event) => {

        if (window.innerWidth < 950) return;

        const rect = heroVisual.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (centerY - y) / 22;
        const rotateY = (x - centerX) / 22;

        profileCard.style.animation = "none";

        profileCard.style.transform =
            `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

    });

    heroVisual.addEventListener("mouseleave", () => {

        profileCard.style.transform = "";
        profileCard.style.animation = "";

    });

}


// 8. MOUSE SPOTLIGHT

const spotlight = document.getElementById("spotlight");

window.addEventListener("mousemove", (event) => {

    spotlight.style.left = event.clientX + "px";
    spotlight.style.top = event.clientY + "px";

});


// 9. SKILL CARD INTERACTIONS

const skillCards = document.querySelectorAll(".skill-card");

skillCards.forEach(card => {

    card.addEventListener("mousemove", (event) => {

        if (window.innerWidth < 700) return;

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        card.style.background = `
            radial-gradient(
                circle at ${x}px ${y}px,
                rgba(0,229,255,.13),
                rgba(15,30,45,.65) 70%
            )
        `;

    });

    card.addEventListener("mouseleave", () => {

        card.style.background = "";

    });

});


// 10. PROJECT CARD INTERACTIONS

const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach(card => {

    card.addEventListener("mousemove", (event) => {

        if (window.innerWidth < 700) return;

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const rotateY = ((x / rect.width) - 0.5) * 5;
        const rotateX = ((y / rect.height) - 0.5) * -5;

        card.style.transform =
            `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "";

    });

});


// 11. ACTIVE NAVIGATION WHILE SCROLLING

const sections = document.querySelectorAll("main section[id]");

const sectionObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const activeId = entry.target.id;

            navItems.forEach(link => {

                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === "#" + activeId
                );

            });

        }

    });

}, {
    rootMargin: "-35% 0px -55% 0px"
});

sections.forEach(section => {
    sectionObserver.observe(section);
});


// 12. AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// 13. SMOOTH ANCHOR NAVIGATION

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", (event) => {

        const targetId = link.getAttribute("href");

        if (targetId === "#") return;

        const target = document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});
