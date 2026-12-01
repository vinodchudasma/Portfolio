let calcScrollValue = () => {
    let scrollProgress = document.getElementById("progress");
    let pos = document.documentElement.scrollTop;

    let calcHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    let scrollValue = calcHeight > 0 ? Math.round((pos * 100) / calcHeight) : 0;

    if (pos > 100) {
        scrollProgress.style.display = "grid";
    } else {
        scrollProgress.style.display = "none";
    }

    scrollProgress.style.background = `conic-gradient(#38bdf8 ${scrollValue}%, #1e293b ${scrollValue}%)`;
};

document.getElementById("progress").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

window.addEventListener("scroll", calcScrollValue);
window.addEventListener("load", calcScrollValue);

// active hamburger menu
let menuIcon = document.querySelector(".menu-icon");
let navlist = document.querySelector(".navlist");
let overlay = document.querySelector(".overlay");

function closeMenu() {
    navlist.classList.remove("active");
    menuIcon.classList.remove("active");
    document.body.classList.remove("open");
}

menuIcon.addEventListener("click", () => {
    menuIcon.classList.toggle("active");
    navlist.classList.toggle("active");
    document.body.classList.toggle("open");
});

navlist.addEventListener("click", closeMenu);
if (overlay) {
    overlay.addEventListener("click", closeMenu);
}

// rotate text js code
let text = document.querySelector(".text p");
if (text) {
    const chars = text.innerText.trim().split("");
    const step = 360 / chars.length;
    text.innerHTML = chars
        .map((char, i) => `<b style="transform:rotate(${i * step}deg)">${char}</b>`)
        .join("");
}

// switch between about buttons
const buttons = document.querySelectorAll('.about-btn button');
const contents = document.querySelectorAll('.content-btn .content');

buttons.forEach((button, index) => {
    button.addEventListener('click', () => {
        contents.forEach(content => content.style.display = 'none');
        if (contents[index]) contents[index].style.display = 'grid';
        buttons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
    });
});

// portfolio filter
if (document.querySelector('.portfolio-gallery')) {
    var mixer = mixitup('.portfolio-gallery', {
        selectors: {
            target: '.portfolio-box'
        },
        animation: {
            duration: 450
        }
    });
}

// Initialize swiperjs if present
if (document.querySelector('.mySwiper')) {
    var swiper = new Swiper(".mySwiper", {
        slidesPerView: 1,
        spaceBetween: 30,
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
        },
        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
        },
        breakpoints: {
            576: {
                slidesPerView: 2,
                spaceBetween: 10,
            },
            1200: {
                slidesPerView: 3,
                spaceBetween: 20,
            },
        }
    });
}

// skill Progress bar
const first_skill = document.querySelector(".skill:first-child");
const sk_counters = document.querySelectorAll(".counter span");
const progress_bars = document.querySelectorAll(".skills svg circle");

let skillsPlayed = false;

function hasReached(el) {
    if (!el) return false;
    let topPosition = el.getBoundingClientRect().top;
    return window.innerHeight >= topPosition + el.offsetHeight * 0.6;
}

function updateCount(num, maxNum) {
    let currentNum = +num.innerText;
    if (currentNum < maxNum) {
        num.innerText = currentNum + 1;
        setTimeout(() => {
            updateCount(num, maxNum);
        }, 12);
    }
}

function skillsCounter() {
    if (!hasReached(first_skill)) return;
    skillsPlayed = true;
    sk_counters.forEach((counter, i) => {
        let target = +counter.dataset.target;
        const circle = progress_bars[i];
        const radius = circle.r.baseVal.value || 64;
        const circumference = 2 * Math.PI * radius;
        const strokeValue = circumference - circumference * (target / 100);

        circle.style.strokeDasharray = `${circumference}`;
        circle.style.strokeDashoffset = `${circumference}`;
        circle.style.setProperty("--target", strokeValue);

        setTimeout(() => {
            updateCount(counter, target);
        }, 300);
    });

    progress_bars.forEach(p => p.style.animation = "progress 1.8s ease-in-out forwards");
}

window.addEventListener("scroll", () => {
    if (!skillsPlayed) skillsCounter();
});
window.addEventListener("load", () => {
    if (!skillsPlayed) skillsCounter();
});

// active menu
let menuLi = document.querySelectorAll("header ul li a");
let section = document.querySelectorAll('section');

function activeMenu() {
    let len = section.length;
    while (--len && window.scrollY + 120 < section[len].offsetTop) { }
    menuLi.forEach(sec => sec.classList.remove("active"));
    if (menuLi[len]) menuLi[len].classList.add("active");
}
activeMenu();
window.addEventListener("scroll", activeMenu);

// scroll reveal
if (typeof ScrollReveal !== "undefined") {
    ScrollReveal({
        distance: "24px",
        duration: 900,
        delay: 120,
    });

    ScrollReveal().reveal('.hero-info,.main-text,.proposal,.heading', { origin: "top" });
    ScrollReveal().reveal('.fillter-buttons,.contact-info', { origin: "left" });
    ScrollReveal().reveal('.about-content,.skills', { origin: "right" });
    ScrollReveal().reveal('.allServices,.portfolio-gallery,footer,.hero-card', { origin: "bottom" });
}
