document.addEventListener("DOMContentLoaded", () => {
  // 1. Light / Dark Mode Toggle Feature
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const themeIcon = themeToggleBtn.querySelector("i");

  // Check saved localStorage theme preference
  const savedTheme = localStorage.getItem("apex_theme");
  if (savedTheme) {
    document.documentElement.setAttribute("data-theme", savedTheme);
    themeIcon.className = savedTheme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
  }

  themeToggleBtn.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";

    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("apex_theme", newTheme);
    themeIcon.className = newTheme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
  });

  // 2. Responsive Mobile Navigation Drawer Toggle
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");

  mobileMenuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });

  // Close mobile drawer when clicking any navigation link
  document.querySelectorAll(".nav-item").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("show");
    });
  });

  // 3. Interactive Service Details Modal Popup
  const serviceModal = document.getElementById("serviceModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalDescription = document.getElementById("modalDescription");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const modalActionBtn = document.getElementById("modalActionBtn");

  document.querySelectorAll(".detail-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const title = button.getAttribute("data-title");
      const desc = button.getAttribute("data-desc");

      modalTitle.textContent = title;
      modalDescription.textContent = desc;
      serviceModal.classList.add("active");
    });
  });

  const closeModal = () => serviceModal.classList.remove("active");
  closeModalBtn.addEventListener("click", closeModal);
  modalActionBtn.addEventListener("click", closeModal);

  serviceModal.addEventListener("click", (e) => {
    if (e.target === serviceModal) closeModal();
  });

  // 4. Contact Form JavaScript Real-Time Validation
  const contactForm = document.getElementById("contactForm");
  const fullName = document.getElementById("fullName");
  const email = document.getElementById("email");
  const subject = document.getElementById("subject");
  const message = document.getElementById("message");

  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const subjectError = document.getElementById("subjectError");
  const messageError = document.getElementById("messageError");

  const toast = document.getElementById("toastNotification");

  function showToast(text) {
    toast.textContent = text;
    toast.classList.add("show");
    setTimeout(() => {
      toast.classList.remove("show");
    }, 4000);
  }

  function validateEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  }

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault(); // Stop page reload

    let isValid = true;

    // Clear previous errors
    nameError.textContent = "";
    emailError.textContent = "";
    subjectError.textContent = "";
    messageError.textContent = "";

    // Validate Full Name
    if (fullName.value.trim().length < 3) {
      nameError.textContent = "Please enter your full name (min 3 characters).";
      isValid = false;
    }

    // Validate Email Address
    if (!validateEmail(email.value.trim())) {
      emailError.textContent = "Please enter a valid email address.";
      isValid = false;
    }

    // Validate Subject
    if (subject.value.trim().length < 3) {
      subjectError.textContent = "Subject line is required (min 3 characters).";
      isValid = false;
    }

    // Validate Message
    if (message.value.trim().length < 10) {
      messageError.textContent = "Message must be at least 10 characters long.";
      isValid = false;
    }

    // Success Action
    if (isValid) {
      showToast("Thank you! Your message has been validated and submitted.");
      contactForm.reset();
    }
  });
});
