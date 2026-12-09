// Coach profile contact button handler
const contactBtn = document.getElementById("contact-coach-btn");
const contactInfo = document.getElementById("contact-info");

contactBtn.addEventListener("click", function () {
    contactInfo.textContent = "Coach Daniel: daniel.kampusfit@example.edu.my | Office Hours: Mon & Thu, 4:00 PM";
});

// Form completion progress bar calculation (4 fields = 25% each)
const form = document.getElementById("membership-form");
const watchedFields = [
    document.getElementById("full-name"),
    document.getElementById("email"),
    document.getElementById("phone"),
    document.getElementById("activity")
];
const progressBar = document.getElementById("form-progress-bar");
const formStatus = document.getElementById("form-status");
const submitMessage = document.getElementById("submit-message");

function updateFormProgress() {
    let filledCount = 0;

    watchedFields.forEach(function (field) {
        if (field && field.value.trim() !== "") {
            filledCount++;
        }
    });

    const percentage = filledCount * 25;
    progressBar.style.width = percentage + "%";
    progressBar.textContent = percentage + "%";
    progressBar.classList.toggle("has-progress", percentage > 0);

    if (percentage === 100) {
        formStatus.textContent = "Ready to submit!";
    } else {
        formStatus.textContent = "";
    }
}

watchedFields.forEach(function (field) {
    if (!field) return;
    field.addEventListener("input", updateFormProgress);
    field.addEventListener("change", updateFormProgress);
});

// Form submission confirmation
form.addEventListener("submit", function (event) {
    event.preventDefault();
    submitMessage.textContent = "Thank you for joining KampusFit! Your membership request has been recorded.";
});
