// ================= TYPING EFFECT =================

const typingText = document.querySelector(".typing-text");

const words = [
    "Full Stack Developer",
    "Frontend Developer",
    "UI Designer",
    "Java Developer"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect(){

    const currentWord = words[wordIndex];

    if(!isDeleting){
        typingText.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

        if(charIndex === currentWord.length){
            isDeleting = true;

            setTimeout(typeEffect, 1500);
            return;
        }

    }else{

        typingText.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

        if(charIndex === 0){
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }
    }

    setTimeout(typeEffect, isDeleting ? 60 : 120);
}

typeEffect();


// ================= AOS ANIMATION =================

AOS.init({
    duration: 1000,
    once: true
});


// ================= BACK TO TOP =================

const topBtn = document.getElementById("topBtn");

window.onscroll = () => {

    if(document.documentElement.scrollTop > 300){
        topBtn.style.display = "block";
    }else{
        topBtn.style.display = "none";
    }
};

topBtn.onclick = () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
};


// ================= SCROLL PROGRESS =================

const progressBar =
    document.querySelector(".progress-bar");

window.addEventListener("scroll", () => {

    const scrollTop =
        document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const scrollPercent =
        (scrollTop / scrollHeight) * 100;

    progressBar.style.width =
        scrollPercent + "%";
});


// ================= CUSTOM CURSOR =================

const cursor =
    document.querySelector(".cursor");

document.addEventListener("mousemove", (e) => {

    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
});


// ================= NAVBAR SCROLL =================

const header =
    document.querySelector(".header");

window.addEventListener("scroll", () => {

    header.classList.toggle(
        "scrolled",
        window.scrollY > 50
    );
});


// ================= MOBILE MENU =================

const menuToggle =
    document.querySelector(".menu-toggle");

const navLinks =
    document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");
});

// ================= ACTIVE NAVIGATION =================

const sections =
    document.querySelectorAll("section");

const navItems =
    document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach((section) => {

        const sectionTop =
            section.offsetTop;

        if(window.scrollY >= sectionTop - 200){
            current =
                section.getAttribute("id");
        }
    });

    navItems.forEach((link) => {

        link.classList.remove("active");

        if(
            link.getAttribute("href")
            .includes(current)
        ){
            link.classList.add("active");
        }
    });
});


// // ================= CINEMATIC LOADER =================

// window.addEventListener("load", () => {

//     const loader =
//         document.querySelector(".loader");

//     setTimeout(() => {

//         loader.style.transition =
//             "all 1.2s ease";

//         loader.style.transform =
//             "translateY(-100%)";

//         loader.style.opacity =
//             "0";

//         setTimeout(() => {

//             loader.style.display =
//                 "none";

//         }, 1200);

//     }, 3200);
// });

// ================= LOADER =================

// ================= CINEMATIC LOADER =================

// window.addEventListener("load", () => {

//     const loader =
//         document.querySelector(".loader");

//     setTimeout(() => {

//         loader.style.transition =
//             "all 1s ease";

//         loader.style.transform =
//             "translateY(-100%)";

//         loader.style.opacity = "0";

//         setTimeout(() => {

//             loader.style.display = "none";

//         }, 1000);

//     }, 2800);
// });


// ================= MOUSE GLOW =================

const mouseGlow =
    document.querySelector(".mouse-glow");

document.addEventListener("mousemove", (e) => {

    mouseGlow.style.left =
        e.clientX + "px";

    mouseGlow.style.top =
        e.clientY + "px";
});


// ================= CARD TILT EFFECT =================

const cards =
    document.querySelectorAll(
        ".project-card, .info-box, .skill-card, .achievement-card"
    );

cards.forEach((card) => {

    card.addEventListener("mousemove", (e) => {

        const rect =
            card.getBoundingClientRect();

        const x =
            e.clientX - rect.left;

        const y =
            e.clientY - rect.top;

        const centerX =
            rect.width / 2;

        const centerY =
            rect.height / 2;

        const rotateX =
            ((y - centerY) / 20);

        const rotateY =
            ((centerX - x) / 20);

        card.style.transform =
            `rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)
             translateY(-8px)`;
    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "rotateX(0) rotateY(0)";
    });
});

// ================= HERO PARALLAX =================

const hero =
    document.querySelector(".hero");

const heroLeft =
    document.querySelector(".hero-left");

const heroRight =
    document.querySelector(".hero-right");

hero.addEventListener("mousemove", (e) => {

    const x =
        (window.innerWidth / 2 - e.pageX) / 25;

    const y =
        (window.innerHeight / 2 - e.pageY) / 25;

    heroLeft.style.transform =
        `translate(${x}px, ${y}px)`;

    heroRight.style.transform =
        `translate(${-x}px, ${-y}px)`;
});

// ================= CURSOR TRAIL =================

const trail =
    document.querySelector(".cursor-trail");

document.addEventListener("mousemove", (e) => {

    setTimeout(() => {

        trail.style.left =
            e.clientX + "px";

        trail.style.top =
            e.clientY + "px";

    }, 80);
});


// ================= MAGNETIC BUTTONS =================

const magneticButtons =
    document.querySelectorAll(
        ".primary-btn, .secondary-btn, .project-btn, .resume-btn"
    );

magneticButtons.forEach((button) => {

    button.addEventListener("mousemove", (e) => {

        const rect =
            button.getBoundingClientRect();

        const x =
            e.clientX - rect.left - rect.width / 2;

        const y =
            e.clientY - rect.top - rect.height / 2;

        button.style.transform =
            `translate(${x * 0.2}px, ${y * 0.2}px)`;
    });

    button.addEventListener("mouseleave", () => {

        button.style.transform =
            "translate(0,0)";
    });
});


// ================= GLOW TRACKING =================

const glowCards =
    document.querySelectorAll(
        ".project-card, .info-box, .skill-card, .achievement-card"
    );

glowCards.forEach((card) => {

    card.addEventListener("mousemove", (e) => {

        const rect =
            card.getBoundingClientRect();

        const x =
            e.clientX - rect.left;

        const y =
            e.clientY - rect.top;

        card.style.setProperty("--x", `${x}px`);
        card.style.setProperty("--y", `${y}px`);
    });
});

// ================= CURSOR SCALE =================

const interactiveElements =
    document.querySelectorAll(
        "a, button, .project-card, .skill-card"
    );

interactiveElements.forEach((element) => {

    element.addEventListener("mouseenter", () => {

        cursor.classList.add("active");
    });

    element.addEventListener("mouseleave", () => {

        cursor.classList.remove("active");
    });
});


// ================= NAVBAR INDICATOR =================

const navIndicator =
    document.querySelector(".nav-indicator");

navItems.forEach((item) => {

    item.addEventListener("mouseenter", (e) => {

        const rect =
            e.target.getBoundingClientRect();

        const parentRect =
            e.target.parentElement.parentElement
            .getBoundingClientRect();

        navIndicator.style.width =
            rect.width + "px";

        navIndicator.style.left =
            rect.left - parentRect.left + "px";
    });
});


// ================= HERO SCROLL PARALLAX =================

window.addEventListener("scroll", () => {

    const scrollY =
        window.scrollY;

    heroRight.style.transform =
        `translateY(${scrollY * 0.05}px)`;

    heroLeft.style.transform =
        `translateY(${scrollY * -0.03}px)`;
});



// ================= EMAIL JS =================


emailjs.init("X7zLdTuLXN5XQD4ZL");

const contactForm =
    document.getElementById("contact-form");

contactForm.addEventListener("submit", (e) => {

    e.preventDefault();

    emailjs.sendForm(
        "service_8ohkech",
        "template_xc8puke",
        "#contact-form"
    )

     .then(() => {

    showToast(
        "Message sent successfully!",
        "success"
    );

    contactForm.reset();

})  

    .catch(() => {

    showToast(
        "Failed to send message!",
        "error"
    );
});

// ================= TOAST =================

function showToast(message, type){

    const toast =
        document.querySelector(".toast");

    const toastMessage =
        document.querySelector(".toast-message");

    const toastIcon =
        toast.querySelector("i");

    toastMessage.textContent =
        message;

    toast.classList.add("show");

    if(type === "error"){

        toast.classList.add("error");

        toastIcon.className =
            "ri-error-warning-fill";

    }else{

        toast.classList.remove("error");

        toastIcon.className =
            "ri-checkbox-circle-fill";
    }

    setTimeout(() => {

        toast.classList.remove("show");

    }, 3000);
}


});