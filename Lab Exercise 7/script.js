// 4. Automatic Slideshow
let slideIndex = 0;

function showSlides() {
    const slides = document.getElementsByClassName("mySlides");
    if (slides.length === 0) return;

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    slides[slideIndex - 1].style.display = "block";
    setTimeout(showSlides, 3000);
}

showSlides();

// 6. Progress Bar Animation
function moveBar() {
    const bar = document.getElementById("myBar");
    if (!bar) return;

    bar.style.transition = "none";
    bar.style.width = "0%";
    bar.textContent = "0%";

    setTimeout(function () {
        bar.style.transition = "width 0.8s ease";
        bar.style.width = "80%";
        bar.textContent = "80%";
    }, 80);
}

// 7. Collapsible Section
const coll = document.getElementsByClassName("collapsible");
for (let i = 0; i < coll.length; i++) {
    coll[i].addEventListener("click", function () {
        this.classList.toggle("active");
        const content = this.nextElementSibling;
        if (!content) return;

        if (content.style.display === "block") {
            content.style.display = "none";
        } else {
            content.style.display = "block";
        }
    });
}

// 2. Toggle between Sign In and Sign Up
let isSignUp = false;

function toggleForm() {
    isSignUp = !isSignUp;
    document.getElementById("formTitle").textContent = isSignUp ? "Join Book Club" : "Member Sign In";
    document.getElementById("submitBtn").textContent = isSignUp ? "Sign Up" : "Sign In";
    document.getElementById("togglePrompt").textContent = isSignUp ? "Already a member?" : "New reader?";
    document.getElementById("toggleLink").textContent = isSignUp ? "Sign in here" : "Join Book Club";
}