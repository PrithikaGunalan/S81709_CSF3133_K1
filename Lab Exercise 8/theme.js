
/* =====================================================
   FUTURETECH SOLUTIONS
   CUSTOM JAVASCRIPT
   ===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const inquiryForm = document.getElementById("inquiryForm");

    const modalElement = document.getElementById("confirmationModal");

    // Check required elements
    if (!inquiryForm || !modalElement || typeof bootstrap === "undefined") {
        return;
    }

    // Create Bootstrap confirmation modal
    const confirmationModal = new bootstrap.Modal(modalElement);


    // 1. CONTACT FORM VALIDATION
    inquiryForm.addEventListener("submit", (event) => {

        event.preventDefault();
        event.stopPropagation();

        // Activate Bootstrap validation
        inquiryForm.classList.add("was-validated");

        // Check form validity
        if (!inquiryForm.checkValidity()) {

            inquiryForm.querySelector(":invalid")?.focus();

            return;
        }

        // Get customer information
        const userName = document.getElementById("fullName").value.trim();

        const selectedService = document.getElementById("serviceSelect").value;


        // Display customer name
        document.getElementById("modalGreeting").textContent =
            `Thank you, ${userName}!`;


        // Display selected service
        document.getElementById("modalService").textContent =
            selectedService;


        // Show confirmation modal
        confirmationModal.show();

    });


    // 2. RESET FORM AFTER MODAL CLOSES
    modalElement.addEventListener("hidden.bs.modal", () => {

        inquiryForm.reset();

        inquiryForm.classList.remove("was-validated");

    });


    // 3. MOBILE NAVIGATION MENU
    const navbarCollapse = document.getElementById("navbarContent");

    const navLinks = document.querySelectorAll(
        "#navbarContent .nav-link"
    );


    if (navbarCollapse) {

        navLinks.forEach((link) => {

            link.addEventListener("click", () => {

                // Check whether mobile menu is open
                if (navbarCollapse.classList.contains("show")) {

                    // Close mobile navigation menu
                    bootstrap.Collapse
                        .getOrCreateInstance(navbarCollapse)
                        .hide();

                }

            });

        });

    }

});
