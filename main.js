/* ==========================================
   PORTFOLIO JAVASCRIPT
   Author: John Roy Hontarigo
========================================== */

// ============================
// SELECTORS
// ============================

const header = document.getElementById("header");
const menuIcon = document.getElementById("menu-icon");
const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section");
const scrollTopBtn = document.getElementById("scrollTop");

// ============================
// MOBILE MENU
// ============================

menuIcon.addEventListener("click", () => {

    navbar.classList.toggle("active");

    menuIcon.innerHTML = navbar.classList.contains("active")
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';

});

// ============================
// CLOSE MENU WHEN CLICKING LINK
// ============================

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

        menuIcon.innerHTML =
            '<i class="fa-solid fa-bars"></i>';

    });

});

// ============================
// STICKY HEADER
// ============================

window.addEventListener("scroll", () => {

    header.classList.toggle(
        "scrolled",
        window.scrollY > 60
    );

});

// ============================
// ACTIVE NAVIGATION
// ============================

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const top = section.offsetTop - 120;
        const height = section.offsetHeight;

        if (scrollY >= top &&
            scrollY < top + height) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + current
        ) {

            link.classList.add("active");

        }

    });

});

// ============================
// SMOOTH SCROLL
// ============================

navLinks.forEach(link => {

    link.addEventListener("click", e => {

        e.preventDefault();

        const target =
            document.querySelector(
                link.getAttribute("href")
            );

        target.scrollIntoView({

            behavior: "smooth"

        });

    });

});

// ============================
// BACK TO TOP
// ============================

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        scrollTopBtn.classList.add("show");

    } else {

        scrollTopBtn.classList.remove("show");

    }

});

scrollTopBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// ============================
// TYPING EFFECT
// ============================

const words = [

    "Software Developer",
    "Web Developer",
    "Game Developer",
    "Game Tester",
    "Programmer"

];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

const typing =
    document.getElementById("typing");

function typeEffect() {

    const currentWord =
        words[wordIndex];

    if (!deleting) {

        typing.textContent =
            currentWord.substring(
                0,
                charIndex + 1
            );

        charIndex++;

        if (charIndex >
            currentWord.length) {

            deleting = true;

            setTimeout(
                typeEffect,
                1500
            );

            return;

        }

    }

    else {

        typing.textContent =
            currentWord.substring(
                0,
                charIndex - 1
            );

        charIndex--;

        if (charIndex === 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {

                wordIndex = 0;

            }

        }

    }

    setTimeout(

        typeEffect,

        deleting ? 50 : 100

    );

}

typeEffect();

// ==========================================
// SCROLL REVEAL ANIMATION
// ==========================================

const revealElements = document.querySelectorAll(
    ".section-title, .skill-card, .project-card, .service-card, .experience-card, .timeline-item, .about-image, .about-content, .contact-info, .contact-form"
);

const revealObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

            }

        });

    },

    {
        threshold:0.15
    }

);

revealElements.forEach(element=>{

    element.classList.add("reveal");

    revealObserver.observe(element);

});


// ==========================================
// ANIMATE SKILL BARS
// ==========================================

const progressBars = document.querySelectorAll(
    ".progress span"
);

const skillObserver = new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

const bar = entry.target;

const width = bar.style.width;

bar.style.width = "0";

setTimeout(()=>{

bar.style.width = width;

},200);

}

});

},

{

threshold:.5

}

);

progressBars.forEach(bar=>{

skillObserver.observe(bar);

});


// ==========================================
// IMAGE PARALLAX
// ==========================================

const heroImage = document.querySelector(".image-circle");

window.addEventListener("mousemove",(e)=>{

if(!heroImage) return;

const x =
(window.innerWidth/2-e.clientX)/45;

const y =
(window.innerHeight/2-e.clientY)/45;

heroImage.style.transform=
`translate(${x}px,${y}px)`;

});


// ==========================================
// BUTTON RIPPLE EFFECT
// ==========================================

const buttons = document.querySelectorAll(".btn");

buttons.forEach(button=>{

button.addEventListener("click",(e)=>{

const circle =
document.createElement("span");

const size =
Math.max(
button.clientWidth,
button.clientHeight
);

const x =
e.clientX-
button.getBoundingClientRect().left-
size/2;

const y =
e.clientY-
button.getBoundingClientRect().top-
size/2;

circle.style.width=size+"px";
circle.style.height=size+"px";
circle.style.left=x+"px";
circle.style.top=y+"px";

circle.classList.add("ripple");

button.appendChild(circle);

setTimeout(()=>{

circle.remove();

},600);

});

});


// ==========================================
// CONTACT FORM
// ==========================================

const contactForm =
document.querySelector(".contact-form");

if(contactForm){

contactForm.addEventListener("submit",(e)=>{

e.preventDefault();

const inputs =
contactForm.querySelectorAll(
"input, textarea"
);

let valid=true;

inputs.forEach(input=>{

if(input.value.trim()===""){

valid=false;

input.style.borderColor="red";

}else{

input.style.borderColor="var(--primary)";

}

});

if(valid){

alert(
"Thank you! Your message has been sent."
);

contactForm.reset();

}

});

}


// ==========================================
// CURRENT YEAR
// ==========================================

const year =
document.querySelector("#year");

if(year){

year.textContent=
new Date().getFullYear();

}


// ==========================================
// PRELOADER
// ==========================================

window.addEventListener("load",()=>{

document.body.classList.add("loaded");

});


// ==========================================
// LAZY IMAGE FADE
// ==========================================

const images =
document.querySelectorAll("img");

images.forEach(img=>{

img.addEventListener("load",()=>{

img.classList.add("loaded");

});

});


// ==========================================
// NAVBAR SHADOW ON SCROLL
// ==========================================

window.addEventListener("scroll",()=>{

if(window.scrollY>80){

header.style.boxShadow=
"0 10px 30px rgba(0,0,0,.35)";

}else{

header.style.boxShadow=
"none";

}

});


// ==========================================
// CONSOLE MESSAGE
// ==========================================

console.log(
"%cPortfolio Successfully Loaded",
"color:#1E90FF;font-size:18px;font-weight:bold;"
);

console.log(
"Developed by John Roy Hontarigo"
);