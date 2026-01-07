// =======================
// PARTICLES
// =======================
document.addEventListener("DOMContentLoaded", initializeParticles);

function initializeParticles() {
    const particlesContainer = document.getElementById("particles");
    const particleCount = 1000;

    for (let i = 0; i < particleCount; i++) {
        createParticle();
    }

    function createParticle() {
        const particle = document.createElement("div");
        particle.className = "particle";

        // posisi random
        particle.style.left = Math.random() * 100 + "%";

        // delay & durasi random
        particle.style.animationDelay = Math.random() * 5 + "s";
        particle.style.animationDuration = (Math.random() * 8 + 4) + "s";

        particlesContainer.appendChild(particle);

        // remove & recreate
        setTimeout(() => {
            particle.remove();
            createParticle();
        }, 15000);
    }
}


// =======================
// TYPING ANIMATION 1
// =======================
const typingText = document.getElementById('typing-teks');

function initializeTypingAnimation1() {
    const texts = ['WHAT WE DO ', 'WHAT WE DO ', 'WHAT WE DO ', 'WHAT WE DO '];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeText() {
        const currentText = texts[textIndex];

        if (isDeleting) {
            typingText.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingText.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }

        let typespeed = isDeleting ? 50 : 100;

        if (!isDeleting && charIndex === currentText.length) {
            isDeleting = true;
            typespeed = 2000;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            typespeed = 500;
            textIndex = (textIndex + 1) % texts.length;
        }

        setTimeout(typeText, typespeed);
    }

    typeText();
}


// =======================
// TYPING ANIMATION 2
// =======================
const typingText2 = document.getElementById('typing');

function initializeTypingAnimation2() {
    const texts = ['HOW WE WORK ?', 'HOW WE WORK ?', 'HOW WE WORK ?', 'HOW WE WORK ?'];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeText() {
        const currentText = texts[textIndex];

        if (isDeleting) {
            typingText2.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingText2.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }

        let typespeed = isDeleting ? 50 : 100;

        if (!isDeleting && charIndex === currentText.length) {
            isDeleting = true;
            typespeed = 2000;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            typespeed = 500;
            textIndex = (textIndex + 1) % texts.length;
        }

        setTimeout(typeText, typespeed);
    }

    typeText();
}


// =======================
// PAGE HANDLING
// =======================
document.addEventListener("DOMContentLoaded", () => {
    const links = document.querySelectorAll(".nav-link");
    const pages = document.querySelectorAll(".page");

    // fungsi buat nampilin halaman sesuai id
    function showPage(id) {
        pages.forEach(page => page.classList.remove("active"));

        const targetPage = document.querySelector(id);
        if (targetPage) targetPage.classList.add("active");
    }

    // default buka HOME
    showPage("#home");

    // pas link navbar di-klik
    links.forEach(link => {
        link.addEventListener("click", e => {
            e.preventDefault();
            const target = link.getAttribute("href");
            showPage(target);
        });
    });
});


// =======================
// CALL TYPING ANIMATIONS
// =======================
document.addEventListener('DOMContentLoaded', () => {
    initializeTypingAnimation1();
    initializeTypingAnimation2();
});

// Navigasi Mobile (Hamburger Menu)
const hamburger = document.querySelector("#hamburger");
const navMenu = document.querySelector("#nav-menu");

hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
});

// Menutup menu saat salah satu link diklik
document.querySelectorAll(".nav-link").forEach(n => n.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
}));

// Contoh Script Navigasi Page (Jika belum ada)
const links = document.querySelectorAll('.nav-link');
const pages = document.querySelectorAll('.page');

links.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        
        pages.forEach(page => {
            page.classList.remove('active');
            if(page.id === targetId) {
                page.classList.add('active');
            }
        });
    });
});

