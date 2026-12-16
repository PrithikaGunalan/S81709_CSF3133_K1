document.addEventListener("DOMContentLoaded", () => {
  // 1. Keep footer copyright year current
  const yearEl = document.getElementById("footerYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Collapse mobile navbar menu after clicking a navigation link
  const navCollapseEl = document.getElementById("resortNav");
  const navLinks = document.querySelectorAll(".resort-navbar .nav-link");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navCollapseEl && navCollapseEl.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapseEl);
        bsCollapse.hide();
      }
    });
  });

  // 3. Highlight active nav link based on visible section
  const trackedSections = [
    { id: "heroCarousel", href: "#heroCarousel" },
    { id: "about", href: "#about" },
    { id: "rooms", href: "#rooms" },
    { id: "enquiry", href: "#enquiry" }
  ];

  const updateActiveNav = () => {
    const scrollPos = window.scrollY + 140;
    let currentHref = "#heroCarousel";

    trackedSections.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el && el.offsetTop <= scrollPos) {
        currentHref = sec.href;
      }
    });

    navLinks.forEach((link) => {
      const isCurrent = link.getAttribute("href") === currentHref;
      link.classList.toggle("active", isCurrent);
      if (isCurrent) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  // 4. Pre-select room type when clicking a "Book" or modal CTA button
  const roomSelect = document.getElementById("roomType");
  document.querySelectorAll("[data-room]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const chosenRoom = btn.getAttribute("data-room");
      if (roomSelect && chosenRoom) {
        roomSelect.value = chosenRoom;
      }
    });
  });

  // 5. Bootstrap form validation and confirmation alert
  const form = document.getElementById("enquiryForm");
  const successAlert = document.getElementById("formSuccessAlert");

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        event.stopPropagation();
        if (successAlert) {
          successAlert.classList.add("d-none");
        }
      } else if (successAlert) {
        successAlert.classList.remove("d-none");
        successAlert.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      form.classList.add("was-validated");
    });
  }
});
