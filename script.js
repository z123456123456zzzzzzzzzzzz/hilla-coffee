document.addEventListener("DOMContentLoaded", function () {
  initMenuFilter();
  initContactForm();
});

function initMenuFilter() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const menuRows = document.querySelectorAll(".menu-table tbody tr");

  if (!filterButtons.length || !menuRows.length) {
    return;
  }

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const selectedCategory = button.getAttribute("data-category");

      filterButtons.forEach(function (btn) {
        btn.classList.remove("active");
      });
      button.classList.add("active");

      menuRows.forEach(function (row) {
        const rowCategory = row.getAttribute("data-category");
        const shouldShow =
          selectedCategory === "all" || rowCategory === selectedCategory;

        row.style.display = shouldShow ? "" : "none";
      });
    });
  });
}

function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) {
    return;
  }

  const nameInput = document.getElementById("fullName");
  const emailInput = document.getElementById("email");
  const topicInput = document.getElementById("topic");
  const messageInput = document.getElementById("message");
  const statusEl = document.getElementById("formStatus");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    clearErrors(form);
    if (statusEl) {
      statusEl.textContent = "";
      statusEl.className = "form-status";
    }

    let isValid = true;

    const fullName = nameInput ? nameInput.value.trim() : "";
    if (!fullName) {
      showError("nameError", "Please enter your full name.");
      isValid = false;
    } else if (fullName.length < 2) {
      showError("nameError", "Name must be at least 2 characters.");
      isValid = false;
    }

    const email = emailInput ? emailInput.value.trim() : "";
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      showError("emailError", "Please enter your email address.");
      isValid = false;
    } else if (!emailPattern.test(email)) {
      showError("emailError", "Please enter a valid email address.");
      isValid = false;
    }

    const topic = topicInput ? topicInput.value.trim() : "";
    if (!topic) {
      showError("topicError", "Please select a topic.");
      isValid = false;
    }

    const message = messageInput ? messageInput.value.trim() : "";
    if (!message) {
      showError("messageError", "Please enter your message.");
      isValid = false;
    } else if (message.length < 10) {
      showError("messageError", "Message must be at least 10 characters.");
      isValid = false;
    }

    if (!isValid) {
      if (statusEl) {
        statusEl.textContent = "Please fix the highlighted fields above.";
        statusEl.classList.add("is-error");
      }
      return;
    }

    if (statusEl) {
      statusEl.textContent =
        "Thank you! Your message has been validated and submitted.";
      statusEl.classList.add("is-success");
    }
    form.reset();
  });
}

function showError(elementId, message) {
  const errorEl = document.getElementById(elementId);
  if (errorEl) {
    errorEl.textContent = message;
  }
}

function clearErrors(form) {
  const errorEls = form.querySelectorAll(".error-message");
  errorEls.forEach(function (el) {
    el.textContent = "";
  });
}