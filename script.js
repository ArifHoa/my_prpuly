/* =========================
   THEME TOGGLE
========================= */
const themeToggle = document.getElementById("themeToggle");
const body = document.body;

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {
    body.classList.add("light");
    themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
}

/* Automatically cycle the accent colors */
const accentPalettes = [
    { primary: "#8b5cf6", secondary: "#22d3ee", lightPrimary: "#6d4aff", lightSecondary: "#087c98" },
    { primary: "#ec4899", secondary: "#f97316", lightPrimary: "#be185d", lightSecondary: "#c2410c" },
    { primary: "#3b82f6", secondary: "#a855f7", lightPrimary: "#1d4ed8", lightSecondary: "#7e22ce" },
    { primary: "#10b981", secondary: "#a3e635", lightPrimary: "#047857", lightSecondary: "#4d7c0f" },
    { primary: "#f97316", secondary: "#facc15", lightPrimary: "#c2410c", lightSecondary: "#a16207" }
];

const prefersReducedColorMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const accentMotionEnabled = !prefersReducedColorMotion;
let accentIndex = 0;

function applyAccentPalette(palette) {
    const lightPrimary = body.classList.contains("light");
    body.style.setProperty("--primary", lightPrimary ? palette.lightPrimary : palette.primary);
    body.style.setProperty("--secondary", lightPrimary ? palette.lightSecondary : palette.secondary);
}

if (accentMotionEnabled) {
    applyAccentPalette(accentPalettes[accentIndex]);
    window.setInterval(() => {
        accentIndex = (accentIndex + 1) % accentPalettes.length;
        applyAccentPalette(accentPalettes[accentIndex]);
    }, 5200);
}

themeToggle.addEventListener("click", () => {
    body.classList.toggle("light");

    const isLight = body.classList.contains("light");

    if (accentMotionEnabled) {
        applyAccentPalette(accentPalettes[accentIndex]);
    }

    themeToggle.innerHTML = isLight
        ? '<i class="fa-solid fa-sun"></i>'
        : '<i class="fa-solid fa-moon"></i>';

    localStorage.setItem(
        "portfolio-theme",
        isLight ? "light" : "dark"
    );
});

/* =========================
   MOBILE MENU
========================= */
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");

    menuBtn.innerHTML = navLinks.classList.contains("open")
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
});

/* =========================
   SCROLL REVEAL ANIMATION
========================= */
const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(element => observer.observe(element));

/* =========================
   BACK TO TOP
========================= */
const backTop = document.getElementById("backTop");

window.addEventListener("scroll", () => {
    if (window.scrollY > 500) {
        backTop.classList.add("show");
    } else {
        backTop.classList.remove("show");
    }
});

/* =========================
   DYNAMIC YEAR
========================= */
document.getElementById("year").textContent =
    new Date().getFullYear();

/* =========================
   CONTACT FORM
========================= */
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    const mailSubject = encodeURIComponent(subject);
    const mailBody = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\n\nMessage:\n" + message
    );

    window.location.href =
        "mailto:arifhossain113365@gmail.com" +
        "?subject=" + mailSubject +
        "&body=" + mailBody;
});

/* =========================
   ACTIVE NAV LINK
========================= */
const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navItems.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});
/* Animated hero role */
const animatedRoleHeading = document.querySelector(".hero-content h2");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (animatedRoleHeading && !reducedMotion) {
    const roles = [
        "Web Developer",
        "Creative Problem Solver",
        "Frontend Developer",
        "WordPress Developer"
    ];
    const roleText = document.createElement("span");
    roleText.className = "typing-role";
    roleText.setAttribute("aria-hidden", "true");
    animatedRoleHeading.setAttribute("aria-label", "Web Developer and Creative Problem Solver");
    animatedRoleHeading.replaceChildren(roleText);

    let roleIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function animateRole() {
        const role = roles[roleIndex];
        roleText.textContent = role.slice(0, characterIndex);

        if (!deleting && characterIndex < role.length) {
            characterIndex++;
            window.setTimeout(animateRole, 85);
        } else if (!deleting) {
            deleting = true;
            window.setTimeout(animateRole, 1500);
        } else if (characterIndex > 0) {
            characterIndex--;
            window.setTimeout(animateRole, 40);
        } else {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            window.setTimeout(animateRole, 350);
        }
    }

    animateRole();
}

/* Restart each skill icon animation on mouse hover or touch */
const skillSpinTimers = new WeakMap();

function playSkillIconSpin(card) {
    card.classList.remove("is-rotating");
    void card.offsetWidth;
    card.classList.add("is-rotating");

    window.clearTimeout(skillSpinTimers.get(card));
    skillSpinTimers.set(card, window.setTimeout(() => {
        card.classList.remove("is-rotating");
    }, 1550));
}

document.querySelectorAll(".skill-card").forEach(card => {
    card.addEventListener("pointerenter", event => {
        if (event.pointerType === "mouse") {
            playSkillIconSpin(card);
        }
    });

    card.addEventListener("pointerdown", event => {
        if (event.pointerType === "touch") {
            playSkillIconSpin(card);
        }
    });
});
