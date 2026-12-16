document.addEventListener("DOMContentLoaded", () => {
  const cart = [];
  const badgeEl = document.getElementById("cartCountBadge");
  const cartEmptyMsg = document.getElementById("cartEmptyMsg");
  const cartItemsList = document.getElementById("cartItemsList");
  const cartTotalText = document.getElementById("cartTotalText");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const checkoutBtn = document.getElementById("checkoutBtn");
  const toastEl = document.getElementById("cartToast");
  const toastBodyEl = document.getElementById("cartToastBody");
  const contactForm = document.getElementById("contactForm");
  const contactSuccess = document.getElementById("contactSuccess");
  const yearEl = document.getElementById("storeYear");

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const toast = toastEl && window.bootstrap
    ? new window.bootstrap.Toast(toastEl, { delay: 2200 })
    : null;

  function renderCart() {
    if (badgeEl) {
      badgeEl.textContent = String(cart.length);
    }

    if (!cartItemsList || !cartEmptyMsg || !cartTotalText) return;

    if (cart.length === 0) {
      cartEmptyMsg.classList.remove("d-none");
      cartItemsList.classList.add("d-none");
      cartItemsList.innerHTML = "";
      cartTotalText.textContent = "RM 0.00";
      return;
    }

    cartEmptyMsg.classList.add("d-none");
    cartItemsList.classList.remove("d-none");
    cartItemsList.innerHTML = "";

    let total = 0;
    cart.forEach((item) => {
      total += item.price;

      const li = document.createElement("li");
      li.className = "list-group-item d-flex justify-content-between align-items-center";

      const nameSpan = document.createElement("span");
      nameSpan.textContent = item.name;

      const priceStrong = document.createElement("strong");
      priceStrong.textContent = `RM ${item.price.toFixed(2)}`;

      li.append(nameSpan, priceStrong);
      cartItemsList.appendChild(li);
    });

    cartTotalText.textContent = `RM ${total.toFixed(2)}`;
  }

  document.querySelectorAll(".add-to-cart").forEach((button) => {
    button.addEventListener("click", () => {
      const name = button.dataset.name || "Item";
      const price = parseFloat(button.dataset.price || "0");
      cart.push({ name, price });
      renderCart();

      if (toast && toastBodyEl) {
        toastBodyEl.textContent = `Added "${name}" (RM ${price.toFixed(2)}) to cart.`;
        toast.show();
      }
    });
  });

  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
      cart.length = 0;
      renderCart();
    });
  }

  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      if (cart.length === 0) {
        if (toast && toastBodyEl) {
          toastBodyEl.textContent = "Your cart is empty. Add an item before checking out.";
          toast.show();
        }
        return;
      }

      const finalTotal = cartTotalText ? cartTotalText.textContent : "RM 0.00";
      cart.length = 0;
      renderCart();

      const modalEl = document.getElementById("cartModal");
      if (modalEl && window.bootstrap) {
        const modalInstance = window.bootstrap.Modal.getOrCreateInstance(modalEl);
        modalInstance.hide();
      }

      if (toast && toastBodyEl) {
        toastBodyEl.textContent = `Order placed! Total paid: ${finalTotal}.`;
        toast.show();
      }
    });
  }

  // Update active nav link when clicked and close mobile menu
  const navLinks = document.querySelectorAll(".tz-navbar .nav-link");
  const navCollapseEl = document.getElementById("menu");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((item) => item.classList.remove("active"));
      link.classList.add("active");

      if (navCollapseEl && navCollapseEl.classList.contains("show") && window.bootstrap) {
        const bsCollapse = window.bootstrap.Collapse.getOrCreateInstance(navCollapseEl);
        bsCollapse.hide();
      }
    });
  });

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.classList.add("was-validated");
        return;
      }

      if (contactSuccess) {
        contactSuccess.classList.remove("d-none");
      }
      contactForm.reset();
      contactForm.classList.remove("was-validated");
    });
  }
});