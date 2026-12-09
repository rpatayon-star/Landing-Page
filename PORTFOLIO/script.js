const background = document.getElementById("home");

const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const dots = document.querySelectorAll(".dot");

const images = [
    "images/image 1.jpg",
    "images/image 2.jpg",
    "images/image 3.jpg"
];

let currentIndex = 0;

function changeBackground() {

    background.style.backgroundImage =
        "url('" + images[currentIndex] + "')";

    dots.forEach(function(dot, index) {

        dot.classList.toggle(
            "active",
            index === currentIndex
        );

    });

}

nextBtn.addEventListener("click", function() {

    currentIndex = (currentIndex + 1) % images.length;

    changeBackground();

});

prevBtn.addEventListener("click", function() {

    currentIndex =
        (currentIndex - 1 + images.length) % images.length;

    changeBackground();

});

dots.forEach(function(dot, index) {

    dot.addEventListener("click", function() {

        currentIndex = index;

        changeBackground();

    });

});

changeBackground();

const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(
    "#home, #about, #projects, #skills, #contact"
);

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        link.classList.add("active");

        document.getElementById("navLinks").classList.remove("show");

    });

});

window.addEventListener("scroll", function() {

    let currentSection = "home";

    sections.forEach(function(section) {

        const sectionTop = section.offsetTop - 150;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionBottom
        ) {
            currentSection = section.id;
        }

    });

    navLinks.forEach(function(link) {

        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + currentSection
        );

    });

});

const menuToggle = document.getElementById("menuToggle");
const navLinksContainer = document.getElementById("navLinks");

menuToggle.addEventListener("click", function() {

    navLinksContainer.classList.toggle("show");

});

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("visitorName").value;
    const email = document.getElementById("visitorEmail").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;

    const recipient = "your-email@example.com";

    const body =
        "Name: " + name +
        "\nEmail: " + email +
        "\n\nMessage:\n" + message;

    const mailLink =
        "mailto:" + recipient +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

    window.location.href = mailLink;

});

const skillButtons = document.querySelectorAll(".skill-button");

const skillPercentage = document.getElementById("skillPercentage");
const selectedSkill = document.getElementById("selectedSkill");
const skillProgress = document.getElementById("skillProgress");
const skillCircle = document.getElementById("skillCircle");
const skillStatus = document.getElementById("skillStatus");

skillButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const skill = button.getAttribute("data-skill");
        const percent = Number(button.getAttribute("data-percent"));

        selectedSkill.textContent = skill;

        skillPercentage.textContent = percent + "%";

        skillProgress.style.width = percent + "%";

        skillCircle.style.background =
            "conic-gradient(#ff72d2 " +
            (percent * 3.6) +
            "deg, #444 0deg)";

        skillStatus.textContent =
            percent >= 85 ? "Excellent Progress" :
            percent >= 70 ? "Good Progress" :
            percent >= 50 ? "Developing Skill" :
            "Needs Improvement";

        skillButtons.forEach(function(item) {
            item.classList.remove("active");
        });

        button.classList.add("active");

    });

});
