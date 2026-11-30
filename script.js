/* =========================================================
   AM MOTION LAB — script.js
   Learn • Create • Earn
   Vanilla JS with backend email delivery.
   ========================================================= */

(function () {
  "use strict";

  /* =========================================================
     1. CONFIG
     ========================================================= */
  const MAX_FILE_SIZE_MB = 20;
  const ALLOWED_FILE_TYPES = [".pdf", ".jpg", ".jpeg", ".png", ".mp4"];

  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* =========================================================
     2. DOM REFERENCES
     ========================================================= */
  const nav = document.getElementById("nav");
  const navBurger = document.getElementById("navBurger");
  const mobileMenu = document.getElementById("mobileMenu");

  const revealEls = document.querySelectorAll("[data-reveal]");

  const learnCards = document.querySelectorAll(".learn-card");
  const courseButtons = document.querySelectorAll("[data-course]");
  const projectButtons = document.querySelectorAll("[data-project]");

  const modalOverlay = document.getElementById("modalOverlay");
  const modalClose = document.getElementById("modalClose");
  const modalContent = document.getElementById("modalContent");

  const processLineFill = document.querySelector(".process__line-fill");
  const processTrack = document.querySelector(".process__track");

  const accordionItems = document.querySelectorAll(".accordion__item");

  const enquiryForm = document.getElementById("enquiryForm");
  const enquiryStatus = document.getElementById("enquiryStatus");
  (function preselectContactInterest() {
    const interest = document.getElementById("interest");
    const requestedInterest = new URLSearchParams(window.location.search).get("interest");
    if (!interest || !requestedInterest) return;
    const matchingOption = Array.from(interest.options).find(function (option) {
      return option.textContent.trim().toLowerCase() === requestedInterest.trim().toLowerCase();
    });
    if (matchingOption) interest.value = matchingOption.value || matchingOption.textContent.trim();
  })();

  const dropzone = document.getElementById("dropzone");
  const fileInput = document.getElementById("fileInput");
  const fileChosen = document.getElementById("fileChosen");
  const fileNameEl = document.getElementById("fileName");
  const fileRemoveBtn = document.getElementById("fileRemove");

  const yearEl = document.getElementById("year");

  /* =========================================================
     3. NAVIGATION
     ========================================================= */
  (function initNavScrollState() {
    if (!nav) return;

    function updateNavState() {
      if (window.scrollY > 12) {
        nav.classList.add("is-scrolled");
      } else {
        nav.classList.remove("is-scrolled");
      }
    }

    updateNavState();
    window.addEventListener("scroll", updateNavState, { passive: true });
  })();

  // All internal anchor links (desktop nav, mobile nav, footer, hero, CTAs)
  // already rely on native smooth scrolling via CSS `scroll-behavior: smooth`.
  // We just make sure the mobile menu closes correctly when a link is used,
  // and guard against empty "#" links breaking navigation.
  document.addEventListener("click", function (e) {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;

    const targetId = link.getAttribute("href");
    if (!targetId || targetId === "#") {
      e.preventDefault();
      return;
    }

    const targetEl = document.querySelector(targetId);
    if (!targetEl) return; // let the browser handle it if section doesn't exist

    // Close the mobile menu whenever a nav link inside it is clicked.
    if (mobileMenu && mobileMenu.contains(link)) {
      closeMobileMenu();
    }
  });

  /* =========================================================
     4. MOBILE MENU
     ========================================================= */
  function openMobileMenu() {
    if (!mobileMenu || !navBurger) return;
    mobileMenu.classList.add("is-open");
    navBurger.setAttribute("aria-expanded", "true");
    navBurger.setAttribute("aria-label", "Close menu");
    document.body.style.overflow = "hidden";
  }

  function closeMobileMenu() {
    if (!mobileMenu || !navBurger) return;
    mobileMenu.classList.remove("is-open");
    navBurger.setAttribute("aria-expanded", "false");
    navBurger.setAttribute("aria-label", "Open menu");
    document.body.style.overflow = "";
  }

  function isMobileMenuOpen() {
    return !!(mobileMenu && mobileMenu.classList.contains("is-open"));
  }

  if (navBurger && mobileMenu) {
    navBurger.addEventListener("click", function () {
      if (isMobileMenuOpen()) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });

    // Close when clicking outside the menu / burger.
    document.addEventListener("click", function (e) {
      if (!isMobileMenuOpen()) return;
      const clickedInsideMenu = mobileMenu.contains(e.target);
      const clickedBurger = navBurger.contains(e.target);
      if (!clickedInsideMenu && !clickedBurger) {
        closeMobileMenu();
      }
    });

    // Close with Escape.
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && isMobileMenuOpen()) {
        closeMobileMenu();
        navBurger.focus();
      }
    });

    // Safety: if the viewport is resized up past the mobile breakpoint
    // while the menu is open, close it so it doesn't get stuck.
    window.addEventListener("resize", function () {
      if (window.innerWidth > 760 && isMobileMenuOpen()) {
        closeMobileMenu();
      }
    });
  }

  /* Keep the course list inside Learn; support pointer, touch and keyboard. */
  (function initLearnMenu() {
    const root = document.getElementById("learnNav");
    const trigger = root && root.querySelector(".learn-nav__trigger");
    if (!root || !trigger) return;
    function close() {
      root.classList.remove("is-open");
      trigger.setAttribute("aria-expanded", "false");
    }
    trigger.addEventListener("click", function () {
      root.classList.add("is-open");
      trigger.setAttribute("aria-expanded", "true");
    });
    root.addEventListener("pointerenter", function () {
      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        root.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
    root.addEventListener("pointerleave", function () {
      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) close();
    });
    document.addEventListener("click", function (event) {
      if (!root.contains(event.target)) close();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && trigger.getAttribute("aria-expanded") === "true") {
        close();
        trigger.focus();
      }
    });
    root.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", close);
    });
  })();

  /* Desktop-only, pointer-driven depth. Touch devices keep the light static composition. */
  (function initHeroDepth() {
    const visual = document.querySelector(".hero__visual");
    const desktopPointer = window.matchMedia && window.matchMedia("(min-width: 861px) and (hover: hover) and (pointer: fine)").matches;
    if (!visual || !desktopPointer || prefersReducedMotion) return;

    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;
    function paintDepth() {
      frame = 0;
      visual.style.setProperty("--tilt-x", (pointerX * 8).toFixed(2) + "deg");
      visual.style.setProperty("--tilt-y", (pointerY * -7).toFixed(2) + "deg");
      visual.style.setProperty("--main-shift-x", (pointerX * 5).toFixed(1) + "px");
      visual.style.setProperty("--main-shift-y", (pointerY * 4).toFixed(1) + "px");
      visual.style.setProperty("--back-shift-x", (pointerX * -10).toFixed(1) + "px");
      visual.style.setProperty("--back-shift-y", (pointerY * -8).toFixed(1) + "px");
      visual.style.setProperty("--note-shift-x", (pointerX * 7).toFixed(1) + "px");
      visual.style.setProperty("--note-shift-y", (pointerY * 6).toFixed(1) + "px");
      visual.style.setProperty("--stamp-shift-x", (pointerX * 4).toFixed(1) + "px");
      visual.style.setProperty("--stamp-shift-y", (pointerY * 5).toFixed(1) + "px");
    }
    visual.addEventListener("pointermove", function (event) {
      const bounds = visual.getBoundingClientRect();
      pointerX = Math.max(-1, Math.min(1, ((event.clientX - bounds.left) / bounds.width - .5) * 2));
      pointerY = Math.max(-1, Math.min(1, ((event.clientY - bounds.top) / bounds.height - .5) * 2));
      visual.classList.add("is-3d");
      if (!frame) frame = window.requestAnimationFrame(paintDepth);
    }, { passive: true });
    visual.addEventListener("pointerleave", function () {
      visual.classList.remove("is-3d");
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      pointerX = 0;
      pointerY = 0;
      ["--tilt-x", "--tilt-y", "--main-shift-x", "--main-shift-y", "--back-shift-x", "--back-shift-y", "--note-shift-x", "--note-shift-y", "--stamp-shift-x", "--stamp-shift-y"].forEach(function (property) {
        visual.style.removeProperty(property);
      });
    });

    const heroTitle = document.querySelector("#home .hero__title");
    if (heroTitle) {
      heroTitle.addEventListener("pointermove", function (event) {
        const bounds = heroTitle.getBoundingClientRect();
        const x = Math.max(-1, Math.min(1, ((event.clientX - bounds.left) / bounds.width - .5) * 2));
        const y = Math.max(-1, Math.min(1, ((event.clientY - bounds.top) / bounds.height - .5) * 2));
        heroTitle.style.setProperty("--title-shift-x", (x * 3).toFixed(1) + "px");
        heroTitle.style.setProperty("--title-shift-y", (y * 2).toFixed(1) + "px");
        heroTitle.style.setProperty("--title-aura-x", (x * 5).toFixed(1) + "px");
        heroTitle.style.setProperty("--title-aura-y", (y * 4).toFixed(1) + "px");
      }, { passive: true });
      heroTitle.addEventListener("pointerleave", function () {
        ["--title-shift-x", "--title-shift-y", "--title-aura-x", "--title-aura-y"].forEach(function (property) {
          heroTitle.style.removeProperty(property);
        });
      });
    }
  })();

  /* Add pointer-following 3D tilt to course cards on desktop, without a rendering library. */
  (function initCourseCardDepth() {
    const cards = document.querySelectorAll(".course-card");
    const desktopPointer = window.matchMedia && window.matchMedia("(min-width: 861px) and (hover: hover) and (pointer: fine)").matches;
    if (!cards.length || !desktopPointer || prefersReducedMotion) return;

    cards.forEach(function (card) {
      let frame = 0;
      let pointerX = 0;
      let pointerY = 0;
      function paintDepth() {
        frame = 0;
        card.style.setProperty("--card-tilt-x", (pointerX * 5).toFixed(2) + "deg");
        card.style.setProperty("--card-tilt-y", (pointerY * -4).toFixed(2) + "deg");
        card.style.setProperty("--card-shift-x", (pointerX * -5).toFixed(1) + "px");
        card.style.setProperty("--card-shift-y", (pointerY * -4).toFixed(1) + "px");
      }
      card.addEventListener("pointermove", function (event) {
        const bounds = card.getBoundingClientRect();
        pointerX = Math.max(-1, Math.min(1, ((event.clientX - bounds.left) / bounds.width - .5) * 2));
        pointerY = Math.max(-1, Math.min(1, ((event.clientY - bounds.top) / bounds.height - .5) * 2));
        card.classList.add("is-3d");
        if (!frame) frame = window.requestAnimationFrame(paintDepth);
      }, { passive: true });
      card.addEventListener("pointerleave", function () {
        card.classList.remove("is-3d");
        if (frame) window.cancelAnimationFrame(frame);
        frame = 0;
        pointerX = 0;
        pointerY = 0;
        ["--card-tilt-x", "--card-tilt-y", "--card-shift-x", "--card-shift-y"].forEach(function (property) {
          card.style.removeProperty(property);
        });
      });
    });
  })();

  /* =========================================================
     5. SCROLL REVEALS
     ========================================================= */
  (function initScrollReveal() {
    if (!revealEls.length) return;

    if (prefersReducedMotion) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
  })();

  /* =========================================================
     6. MODALS (shared: learning areas, courses, projects)
     ========================================================= */
  let lastFocusedEl = null;

  function openModal(html) {
    if (!modalOverlay || !modalContent) return;

    modalContent.innerHTML = html;
    lastFocusedEl = document.activeElement;

    modalOverlay.classList.add("is-open");
    modalOverlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    if (modalClose) {
      modalClose.focus();
    }
  }

  function closeModal() {
    if (!modalOverlay) return;

    modalOverlay.classList.remove("is-open");
    modalOverlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";

    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function isModalOpen() {
    return !!(modalOverlay && modalOverlay.classList.contains("is-open"));
  }

  if (modalClose) {
    modalClose.addEventListener("click", closeModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener("click", function (e) {
      if (e.target === modalOverlay) {
        closeModal();
      }
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && isModalOpen()) {
      closeModal();
    }
  });

  // Small helper: escape text pulled from the DOM before re-inserting it
  // as HTML, so modal content can never break markup.
  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str == null ? "" : str;
    return div.innerHTML;
  }

  // --- 6a. "What You'll Learn" cards -> modal -------------------------
  // Content is read directly from the existing HTML (the learn card
  // itself, plus the matching course card's skill chips, since both
  // already describe the same discipline). Nothing is invented.
  learnCards.forEach((card) => {
    const detailsButton = card.querySelector("[data-learn-details]");
    if (!detailsButton) return;
    detailsButton.addEventListener("click", function () {
      const key = card.getAttribute("data-panel");
      const title = card.querySelector("h3")
        ? card.querySelector("h3").innerHTML
        : "";
      const desc = card.querySelector("p")
        ? card.querySelector("p").textContent
        : "";

      let skillsHtml = "";
      if (key) {
        const matchingCourse = document.querySelector(
          '[data-course="' + key + '"]'
        );
        if (matchingCourse) {
          const courseCard = matchingCourse.closest(".course-card");
          const skillItems = courseCard
            ? courseCard.querySelectorAll(".course-card__skills li")
            : [];
          if (skillItems.length) {
            skillsHtml =
              '<h4>What You\'ll Practice</h4><ul>' +
              Array.from(skillItems)
                .map((li) => "<li>" + escapeHtml(li.textContent) + "</li>")
                .join("") +
              "</ul>";
          }
        }
      }

      const html =
        '<span class="modal__tag">Learning Area</span>' +
        "<h3>" +
        title +
        "</h3>" +
        "<p>" +
        escapeHtml(desc) +
        "</p>" +
        skillsHtml;

      openModal(html);
    });

    // Details and Enter course controls are native buttons and links, so
    // keyboard activation works without extra key handlers.
  });

  // --- 6b. Course cards -> modal ---------------------------------------
  courseButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      const courseCard = btn.closest(".course-card");
      if (!courseCard) return;

      const title = courseCard.querySelector("h3")
        ? courseCard.querySelector("h3").innerHTML
        : "";
      const desc = courseCard.querySelector(".course-card__body > p")
        ? courseCard.querySelector(".course-card__body > p").textContent
        : "";
      const skillItems = courseCard.querySelectorAll(
        ".course-card__skills li"
      );

      let skillsHtml = "";
      if (skillItems.length) {
        skillsHtml =
          "<h4>Core Skills</h4><ul>" +
          Array.from(skillItems)
            .map((li) => "<li>" + escapeHtml(li.textContent) + "</li>")
            .join("") +
          "</ul>";
      }

      const html =
        '<span class="modal__tag">Course</span>' +
        "<h3>" +
        title +
        "</h3>" +
        "<p>" +
        escapeHtml(desc) +
        "</p>" +
        skillsHtml +
        '<p style="margin-top:18px;"><a class="btn btn--primary btn--sm" href="contact.html">Enquire About This Course</a></p>';

      openModal(html);
    });
  });

  // --- 6c. Project / portfolio items -> modal --------------------------
  // Reads whatever is already inside the clicked masonry item (its
  // placeholder label + aspect hint) rather than inventing project data.
  projectButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      const labelEl = btn.querySelector(".media-frame__label");
      const hintEl = btn.querySelector(".media-frame__hint");
      const label = labelEl ? labelEl.textContent : "Project";
      const hint = hintEl ? hintEl.textContent : "";

      const html =
        '<span class="modal__tag">Project</span>' +
        "<h3>" +
        escapeHtml(label) +
        "</h3>" +
        "<p>Visuals for this project will be added here as student and studio work becomes available.</p>" +
        (hint
          ? '<div class="modal__media"><div class="media-frame media-frame--16-9"><div class="media-frame__inner"><p class="media-frame__label">' +
            escapeHtml(label) +
            '</p><p class="media-frame__hint">' +
            escapeHtml(hint) +
            "</p></div></div></div>"
          : "");

      openModal(html);
    });
  });

  /* =========================================================
     7. PROCESS / TIMELINE
     ========================================================= */
  (function initProcessTimeline() {
    if (!processLineFill || !processTrack) return;

    if (prefersReducedMotion) {
      processLineFill.classList.add("is-filled");
      return;
    }

    if (!("IntersectionObserver" in window)) {
      processLineFill.classList.add("is-filled");
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            processLineFill.classList.add("is-filled");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );

    observer.observe(processTrack);
  })();

  /* =========================================================
     8. FAQ (accordion)
     ========================================================= */
  (function initAccordion() {
    if (!accordionItems.length) return;

    accordionItems.forEach((item) => {
      const trigger = item.querySelector(".accordion__trigger");
      const panel = item.querySelector(".accordion__panel");
      if (!trigger || !panel) return;

      // Start closed and accessible.
      trigger.setAttribute("aria-expanded", "false");
      panel.style.maxHeight = "0px";

      trigger.addEventListener("click", function () {
        const isOpen = trigger.getAttribute("aria-expanded") === "true";

        // Close every item first (only one open at a time).
        accordionItems.forEach((otherItem) => {
          const otherTrigger = otherItem.querySelector(".accordion__trigger");
          const otherPanel = otherItem.querySelector(".accordion__panel");
          if (!otherTrigger || !otherPanel) return;
          otherTrigger.setAttribute("aria-expanded", "false");
          otherPanel.style.maxHeight = "0px";
        });

        // Re-open the clicked item if it wasn't already open.
        if (!isOpen) {
          trigger.setAttribute("aria-expanded", "true");
          panel.style.maxHeight = panel.scrollHeight + "px";
        }
      });
    });

    // Keep open panel sized correctly on window resize (text reflow).
    window.addEventListener("resize", function () {
      accordionItems.forEach((item) => {
        const trigger = item.querySelector(".accordion__trigger");
        const panel = item.querySelector(".accordion__panel");
        if (!trigger || !panel) return;
        if (trigger.getAttribute("aria-expanded") === "true") {
          panel.style.maxHeight = panel.scrollHeight + "px";
        }
      });
    });
  })();

  /* =========================================================
     9. FILE UPLOAD (dropzone)
     ========================================================= */
  let selectedFile = null;

  function formatFileSize(bytes) {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  }

  function getFileExtension(name) {
    const idx = name.lastIndexOf(".");
    return idx === -1 ? "" : name.slice(idx).toLowerCase();
  }

  function validateFile(file) {
    const ext = getFileExtension(file.name);
    if (!ALLOWED_FILE_TYPES.includes(ext)) {
      return "Please upload a PDF, JPG, PNG or MP4 file.";
    }
    if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
      return "File is too large. Maximum size is " + MAX_FILE_SIZE_MB + "MB.";
    }
    return null;
  }

  function showFileError(message) {
    setFieldError("file", message);
  }

  function clearFileError() {
    setFieldError("file", "");
  }

  function setSelectedFile(file) {
    const error = validateFile(file);
    if (error) {
      showFileError(error);
      resetFileState();
      return;
    }
    clearFileError();
    selectedFile = file;

    if (fileNameEl) {
      fileNameEl.textContent = file.name + " (" + formatFileSize(file.size) + ")";
    }
    if (fileChosen) fileChosen.hidden = false;
    if (dropzone) dropzone.setAttribute("aria-label", "Change uploaded file: " + file.name);
  }

  function resetFileState() {
    selectedFile = null;
    if (fileInput) fileInput.value = "";
    if (fileChosen) fileChosen.hidden = true;
    if (fileNameEl) fileNameEl.textContent = "";
    if (dropzone) {
      dropzone.setAttribute(
        "aria-label",
        "Upload a file: PDF, JPG, PNG or MP4, up to " + MAX_FILE_SIZE_MB + " megabytes"
      );
    }
  }

  if (dropzone && fileInput) {
    dropzone.addEventListener("click", function () {
      fileInput.click();
    });

    dropzone.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        fileInput.click();
      }
    });

    fileInput.addEventListener("change", function () {
      if (fileInput.files && fileInput.files[0]) {
        setSelectedFile(fileInput.files[0]);
      }
    });

    ["dragenter", "dragover"].forEach((evt) => {
      dropzone.addEventListener(evt, function (e) {
        e.preventDefault();
        e.stopPropagation();
        dropzone.classList.add("is-dragover");
      });
    });

    ["dragleave", "dragend"].forEach((evt) => {
      dropzone.addEventListener(evt, function (e) {
        e.preventDefault();
        e.stopPropagation();
        dropzone.classList.remove("is-dragover");
      });
    });

    dropzone.addEventListener("drop", function (e) {
      e.preventDefault();
      e.stopPropagation();
      dropzone.classList.remove("is-dragover");

      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
        const file = e.dataTransfer.files[0];
        setSelectedFile(file);
        // Keep the native input in sync where the browser allows it.
        try {
          fileInput.files = e.dataTransfer.files;
        } catch (err) {
          /* Some browsers disallow programmatic assignment — safe to ignore. */
        }
      }
    });
  }

  if (fileRemoveBtn) {
    fileRemoveBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      resetFileState();
    });
  }

  /* =========================================================
     10. ENQUIRY FORM / BACKEND EMAIL
     ========================================================= */
  const requiredFields = ["fullName", "email", "phone", "interest", "experience", "message"];

  function setFieldError(name, message) {
    const errorEl = enquiryForm
      ? enquiryForm.querySelector('[data-error-for="' + name + '"]')
      : null;
    const fieldEl = errorEl ? errorEl.closest(".field") : null;

    if (errorEl) errorEl.textContent = message || "";
    if (fieldEl) {
      if (message) {
        fieldEl.classList.add("has-error");
      } else {
        fieldEl.classList.remove("has-error");
      }
    }
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function isValidPhone(value) {
    const digits = value.replace(/\D/g, "");
    return digits.length >= 7;
  }

  function validateField(name) {
    if (!enquiryForm) return true;
    const field = enquiryForm.elements[name];
    if (!field) return true;

    const value = field.value.trim();

    if (!value) {
      setFieldError(name, "This field is required.");
      return false;
    }

    if (name === "email" && !isValidEmail(value)) {
      setFieldError(name, "Please enter a valid email address.");
      return false;
    }

    if (name === "phone" && !isValidPhone(value)) {
      setFieldError(name, "Please enter a valid phone number.");
      return false;
    }

    setFieldError(name, "");
    return true;
  }

  function validateForm() {
    let isValid = true;
    requiredFields.forEach((name) => {
      const fieldValid = validateField(name);
      if (!fieldValid) isValid = false;
    });

    // File is optional overall, but if one was attempted and rejected,
    // block submission until it's fixed or removed.
    const fileErrorEl = enquiryForm.querySelector('[data-error-for="file"]');
    if (fileErrorEl && fileErrorEl.textContent) {
      isValid = false;
    }

    return isValid;
  }

  function setStatus(message, type) {
    if (!enquiryStatus) return;
    enquiryStatus.textContent = message;
    enquiryStatus.classList.remove("is-success", "is-error", "is-info");
    if (type) enquiryStatus.classList.add(type);
  }

  function setSubmitting(isSubmitting) {
    if (!enquiryForm) return;
    const submitBtn = enquiryForm.querySelector(".enquiry__submit");
    if (!submitBtn) return;
    submitBtn.disabled = isSubmitting;
    submitBtn.style.opacity = isSubmitting ? "0.7" : "";
    submitBtn.style.cursor = isSubmitting ? "not-allowed" : "";
  }

  if (enquiryForm) {
    // Live validation as the user leaves each field.
    requiredFields.forEach((name) => {
      const field = enquiryForm.elements[name];
      if (!field) return;
      field.addEventListener("blur", function () {
        validateField(name);
      });
      field.addEventListener("input", function () {
        if (field.closest(".field").classList.contains("has-error")) {
          validateField(name);
        }
      });
    });

    enquiryForm.addEventListener("submit", async function (e) {
      e.preventDefault();

      if (!validateForm()) {
        setStatus("Please fix the highlighted fields and try again.", "is-error");
        const firstError = enquiryForm.querySelector(".field.has-error input, .field.has-error select, .field.has-error textarea");
        if (firstError) firstError.focus();
        return;
      }

      setSubmitting(true);
      setStatus("Sending your enquiry…", "is-info");

      const formData = {
        fullName: enquiryForm.elements.fullName.value.trim(),
        email: enquiryForm.elements.email.value.trim(),
        phone: enquiryForm.elements.phone.value.trim(),
        interest: enquiryForm.elements.interest.value,
        experience: enquiryForm.elements.experience.value,
        message: enquiryForm.elements.message.value.trim(),
        fileName: selectedFile ? selectedFile.name : "",
      };

      try {
        const isLocal = location.hostname === "localhost" || location.hostname === "127.0.0.1";
        const apiBase = isLocal ? "http://localhost:3000" : "https://am-motion-lab-9ui2.onrender.com";
        const response = await fetch(apiBase + "/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok) {
          throw new Error(result.error || "Could not send your question right now. Please try again.");
        }
        setSubmitting(false);
        setStatus(
          result.confirmationSent === false
            ? "Your enquiry was sent. We could not send the confirmation email, so please check your email address."
            : result.aiAnswered
              ? result.aiSource === "course-faq"
                ? "Your enquiry was sent. A quick study FAQ reply and confirmation email are on their way."
                : "Your enquiry was sent. An AI study reply and confirmation email are on their way."
              : "Thank you — your enquiry has been sent successfully. A confirmation email is on its way.",
          "is-success"
        );
        enquiryForm.reset();
        resetFileState();
        requiredFields.forEach((name) => setFieldError(name, ""));
      } catch (err) {
        setSubmitting(false);
        setStatus(err.message || "Something went wrong while sending your enquiry. Please try again or contact us directly.", "is-error");
      }
    });
  }

  /* =========================================================
     11. ACCESSIBILITY / MISC
     ========================================================= */
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* =========================================================
     12. INITIALIZATION
     ========================================================= */
  // Nothing else required — each feature above initializes itself
  // once the DOM references at the top of the file are resolved.
  // This script is loaded with a plain <script src="script.js"> tag
  // at the end of <body>, so the DOM is already available.
})();

/* =========================================================
   COURSE SALES SYSTEM (added module)
   - Rotating course advertisement
   - Course plans / Buy Now
   - 3-step checkout (Course -> Student Details -> Payment)
   - Razorpay integration structure (server-verified)
   Self-contained: does not touch any code above.
   ========================================================= */
(function () {
  "use strict";

  /* ---------------------------------------------------------
     A. CONFIG  — safe for the frontend. NEVER put the Razorpay
     SECRET key here. Only the public Key ID goes in this file.
     The secret lives in backend/.env (see backend/README.md).
     --------------------------------------------------------- */
       const IS_LOCAL = location.hostname === "localhost" || location.hostname === "127.0.0.1";
  const API_BASE = IS_LOCAL ? "http://localhost:3000" : "https://am-motion-lab-9ui2.onrender.com";
  function getStudentToken() {
    try {
      const key = "amml_token";
      let token = sessionStorage.getItem(key) || "";
      // Migrate older persistent sessions to tab-scoped storage once.
      if (!token) {
        token = localStorage.getItem(key) || "";
        if (token) {
          sessionStorage.setItem(key, token);
          localStorage.removeItem(key);
        }
      }
      return token;
    } catch (e) { return ""; }
  }
  const PAYMENT_CONFIG = {
    keyId: "rzp_test_TpItvO0Rb9S0h5",                    // <-- public Key ID (rzp_test_... / rzp_live_...)
    checkoutEndpoint: API_BASE + "/api/create-order",    // backend: creates the Razorpay order
    verifyEndpoint: API_BASE + "/api/verify-payment",    // backend: verifies the payment signature
    businessName: "AM Motion Lab",
    themeColor: "#2563EB",
    currency: "INR",
    checkoutScriptUrl: "https://checkout.razorpay.com/v1/checkout.js",
  };

  // Certificate details were not supplied, so none are promised here.
  // Replace this sentence once AM Motion Lab confirms certification terms.
  const CERTIFICATE_NOTE =
    "Certificate details for this course will be confirmed by AM Motion Lab at enrolment.";

  const AD_INTERVAL_MS = 6000;

  /* ---------------------------------------------------------
     B. COURSE DATA (prices and durations exactly as supplied)
     --------------------------------------------------------- */
  const LEVEL_ORDER = ["basic", "advanced", "professional"];
  const LEVEL_LABEL = {
    basic: "Beginner",
    advanced: "Advanced",
    professional: "Pro Advanced",
  };

  const SUPPORT = {
    basic: ["Live classes", "Limited doubts", "Basic project feedback"],
    advanced: [
      "Live classes",
      "Regular doubts",
      "Project reviews",
      "WhatsApp support",
      "Portfolio guidance",
    ],
    professional: [
      "Everything in Advanced",
      "Priority doubt support",
      "One-to-one project discussion",
      "WhatsApp support",
      "Phone call support when required",
      "Personal project feedback",
      "Freelancing guidance",
      "Career guidance",
    ],
  };

  const COURSES = {
    "video-editing": {
      name: "Video Editing",
      adHeadline: "Master Video Editing",
      skills: ["Cutting & pacing", "Sound design", "Colour basics"],
      levels: {
        basic: { duration: "3–4 Months", price: 1999 },
        advanced: { duration: "4–5 Months", price: 3999 },
        professional: { duration: "5–6 Months", price: 5999 },
      },
    },
    "2d-animation": {
      name: "2D Animation",
      adHeadline: "Learn 2D Animation",
      skills: ["Animation fundamentals", "Animation principles", "Creative visual production"],
      levels: {
        basic: { duration: "4–5 Months", price: 6999 },
        advanced: { duration: "5–6 Months", price: 9999 },
        professional: { duration: "6–7 Months", price: 13999 },
      },
    },
    "graphic-designing": {
      name: "Graphic Designing",
      adHeadline: "Build Professional Design Skills",
      skills: ["Composition", "Branding basics", "Social creatives"],
      levels: {
        basic: { duration: "3–4 Months", price: 1999 },
        advanced: { duration: "4–5 Months", price: 3999 },
        professional: { duration: "5–6 Months", price: 5999 },
      },
    },
    "motion-graphics": {
      name: "Motion Graphics",
      adHeadline: "Create Professional Motion Graphics",
      skills: ["Keyframe animation", "Typography motion", "Compositing"],
      levels: {
        basic: { duration: "3–4 Months", price: 5999 },
        advanced: { duration: "4–5 Months", price: 7999 },
        professional: { duration: "6–7 Months", price: 11999 },
      },
    },
    "3d-animation": {
      name: "3D Animation",
      adHeadline: "Learn 3D Animation with Maya",
      skills: ["3D workflows", "Modelling & animation concepts", "Rendering concepts"],
      levels: {
        basic: { duration: "5–6 Months", price: 14999 },
        advanced: { duration: "6–7 Months", price: 17999 },
        professional: { duration: "7–8 Months", price: 24999 },
      },
    },
  };

  const COURSE_ORDER = ["video-editing", "2d-animation", "graphic-designing", "motion-graphics", "3d-animation"];
  const COURSE_CATALOG = [
    { id: "video-editing", name: "Video Editing", href: "course-digital-audio-video-editing.html", image: "design/video editing.png", desc: "Shape footage and sound into clear, engaging stories with a practical editing workflow.", skills: ["Timeline editing", "Cutting & pacing", "Sound", "Transitions", "Colour basics"] },
    { id: "motion-graphics", name: "Motion Graphics", href: "course-motion-graphics.html", image: "design/motion graphic.png", desc: "Bring type, shapes and images together to make visual messages move with purpose.", skills: ["Keyframes", "Typography", "Shape animation", "Compositing", "Timing"] },
    { id: "2d-animation", name: "2D Animation", href: "course-2d-animation.html", image: "design/2d animation.png", desc: "Give characters and illustrations life with expressive movement, poses and timing.", skills: ["Character design", "Animation principles", "Walk cycles", "Expressions", "Storytelling"] },
    { id: "graphic-designing", name: "Graphic Designing", href: "course-graphic-design.html", image: "design/graphic design.png", desc: "Communicate ideas through typography, colour, layouts and purposeful visual design.", skills: ["Composition", "Typography", "Colour theory", "Branding", "Posters"] },
    { id: "3d-animation", name: "3D Animation", href: "course-3d-animation.html", image: "design/3d animation.png", desc: "Create 3D characters, scenes and movement through modeling, materials and lighting.", skills: ["3D modeling", "Characters", "Materials", "Lighting", "Animation"] },
    { id: "visual-effects", name: "Visual Effects (VFX)", href: "course-visual-effects.html", image: "video_design/vfx.png", desc: "Combine footage and digital elements with compositing, tracking and visual effects.", skills: ["Compositing", "Green screen", "Rotoscoping", "Motion tracking", "Particles"] },
    { id: "game-art-design", name: "Game Art Design", href: "course-game-art-design.html", image: "classes_image/forest man.png", desc: "Design characters, props and environments that build memorable game worlds.", skills: ["Concept art", "Characters", "Environments", "Props", "Game assets"] },
    { id: "ui-ux-design", name: "UI & UX Design", href: "course-ui-ux-design.html", image: "classes_image/airpod 2.jpg", desc: "Plan useful digital experiences with user research, wireframes and interface design.", skills: ["User research", "Journey maps", "Wireframes", "Interfaces", "Prototypes"] },
    { id: "web-design", name: "Web Design", href: "course-web-design.html", image: "video_design/arts.jpg", desc: "Plan and create responsive websites with clear layouts and a consistent visual system.", skills: ["Page layouts", "Responsive design", "Typography", "HTML & CSS", "Interactions"] },
    { id: "interior-design", name: "Interior Design", href: "course-interior-design.html", image: "our_programs_img/home dream.jpeg", desc: "Develop room concepts by working with space, furniture, materials and presentation.", skills: ["Space planning", "Mood boards", "Materials", "Lighting", "Presentation"] },
    { id: "fashion-design", name: "Fashion Design", href: "course-fashion-design.html", image: "our_programs_img/design.jpeg", desc: "Turn a creative direction into fashion concepts, sketches and a cohesive collection.", skills: ["Fashion research", "Sketching", "Colour & fabric", "Garment concepts", "Collection"] },
    { id: "digital-marketing", name: "Digital Marketing", href: "course-digital-marketing.html", image: "our_programs_img/instagram.jpeg", desc: "Plan digital campaigns and content around audiences, channels and measurable goals.", skills: ["Audience research", "Content strategy", "Social media", "SEO", "Analytics"] },
    { id: "digital-photography", name: "Digital Photography", href: "course-digital-photography.html", image: "our_programs_img/capture.jpeg", desc: "Use camera settings, light and composition to make thoughtful visual stories.", skills: ["Camera settings", "Exposure", "Composition", "Lighting", "Photo editing"] },
    { id: "maya", name: "Maya", href: "course-maya.html", image: "video_design/maya 3d.png", desc: "Learn a 3D production workflow in Maya, from modeling and materials to animation.", skills: ["Maya interface", "Modeling", "UVs & materials", "Rigging", "Animation"] },
    { id: "unreal-engine", name: "Unreal Engine", href: "course-unreal-engine.html", image: "classes_image/forest man.png", desc: "Build real-time scenes with environments, materials, lighting and interactive elements.", skills: ["Level setup", "Asset import", "Materials", "Lighting", "Sequencer"] },
    { id: "industry-ready", name: "Industry Ready", href: "course-industry-ready.html", image: "our_programs_img/portfolio.png", desc: "Strengthen creative project habits, presentation, portfolio selection and feedback skills.", skills: ["Creative briefs", "File workflow", "Feedback", "Portfolio", "Presentation"] },
    { id: "autocad", name: "AutoCAD", href: "course-autocad.html", image: "our_programs_img/home.png", desc: "Create accurate 2D technical drawings, dimensions, floor plans and organized design sheets.", skills: ["Drawing tools", "Layers", "Dimensions", "2D drafting", "Floor plans"] },
    { id: "desktop-publishing", name: "DTP — Desktop Publishing", menuName: "DTP", href: "course-desktop-publishing.html", image: "classes_image/graphic design.png", desc: "Combine text, images and typography into print-ready and digital publications.", skills: ["Page layout", "Typography", "Brochures", "Multi-page design", "PDF export"] },
    { id: "tally-prime", name: "Tally Prime", href: "course-tally-prime.html", image: "our_programs_img/computer.png", desc: "Practice computerized accounting, transaction entries, inventory and business reports.", skills: ["Company setup", "Ledgers", "Vouchers", "Inventory", "Reports"] },
    { id: "ccc", name: "CCC — Course on Computer Concepts", menuName: "CCC", href: "course-ccc.html", image: "our_programs_img/computer.png", desc: "Build everyday computer, office productivity, internet and digital communication skills.", skills: ["Computer basics", "Documents", "Spreadsheets", "Email", "Online safety"] },
    { id: "adca", name: "ADCA — Advanced Diploma in Computer Applications", menuName: "ADCA", href: "course-adca.html", image: "our_programs_img/2026.jpeg", desc: "Develop practical skills across office applications, databases, accounting basics and digital documents.", skills: ["Office tools", "Spreadsheets", "Databases", "Accounting basics", "Data management"] },
    { id: "dca", name: "DCA — Diploma in Computer Applications", menuName: "DCA", href: "course-dca.html", image: "our_programs_img/computer.png", desc: "Learn computer operations, office applications, internet use and basic data management.", skills: ["Computer basics", "Documents", "Spreadsheets", "Presentations", "Email"] },
    { id: "computer-fundamentals", name: "Computer Fundamentals", href: "course-computer-fundamentals.html", image: "our_programs_img/computer.png", desc: "Understand hardware, software, operating systems, storage and everyday computer operations.", skills: ["Hardware", "Software", "Operating systems", "Files & folders", "Troubleshooting"] },
  ];
  const AD_ORDER = ["video-editing", "2d-animation", "motion-graphics", "3d-animation", "graphic-designing"];

  // Course features differ by level. Wording is drawn from the existing site
  // copy (fundamentals -> applied project work -> professional workflows).
  function featuresFor(courseId, levelId) {
    const c = COURSES[courseId];
    if (levelId === "basic") {
      return [
        "Fundamentals of " + c.name,
        "Core skills: " + c.skills.join(", "),
        "Practical, project-based learning",
      ];
    }
    if (levelId === "advanced") {
      return [
        "Everything in Beginner",
        "Deeper applied practice in " + c.name,
        "Portfolio-focused project work",
      ];
    }
    return [
      "Everything in Advanced",
      "Job-oriented, professional workflows",
      "Industry-focused projects for freelance or career use",
    ];
  }

  function getPlan(courseId, levelId) {
    const c = COURSES[courseId];
    const l = c && c.levels[levelId];
    if (!c || !l) return null;
    return {
      courseId: courseId,
      levelId: levelId,
      course: c.name,
      level: LEVEL_LABEL[levelId],
      duration: l.duration,
      price: l.price,
      features: featuresFor(courseId, levelId),
      support: SUPPORT[levelId],
    };
  }

  /* ---------------------------------------------------------
     C. HELPERS
     --------------------------------------------------------- */
  const reducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function esc(str) {
    const d = document.createElement("div");
    d.textContent = str == null ? "" : String(str);
    return d.innerHTML;
  }
  function rupees(n) {
    return "\u20B9" + Number(n).toLocaleString("en-IN");
  }
  function startingPrice(courseId) {
    return LEVEL_ORDER.reduce(function (min, lv) {
      return Math.min(min, COURSES[courseId].levels[lv].price);
    }, Infinity);
  }
  function listHtml(items, cls) {
    return '<ul class="' + cls + '">' + items.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>";
  }
  function byId(id) { return document.getElementById(id); }

  /* ---------------------------------------------------------
     D. PLANS SECTION (course tabs + three level cards)
     --------------------------------------------------------- */
  const plansTabs = byId("plansTabs");
  const plansGrid = byId("plansGrid");
  let planCourse = COURSE_ORDER[0];

  (function populateCourseCatalog() {
    const grid = document.querySelector(".courses__grid");
    if (grid) {
      const present = new Set(Array.from(grid.querySelectorAll(".course-card")).map(function (card) { return card.id; }));
      COURSE_CATALOG.forEach(function (course) {
        if (present.has(course.id)) return;
        const card = document.createElement("article");
        card.className = "course-card";
        card.id = course.id;
        card.innerHTML = '<div class="media-frame media-frame--16-9 course-card__media"><img src="' + esc(course.image) + '" alt="' + esc(course.name) + ' course artwork" loading="lazy"></div>' +
          '<div class="course-card__body"><h3><a href="' + esc(course.href) + '">' + esc(course.name) + '</a></h3>' +
          '<p>' + esc(course.desc) + '</p><p class="course-card__label">What you’ll learn</p>' +
          listHtml(course.skills, "course-card__skills") +
          '<div class="course-card__actions"><a class="btn btn--text" href="' + esc(course.href) + '">View Details</a>' +
          '<a href="contact.html?interest=' + encodeURIComponent(course.name) + '" class="btn btn--primary btn--sm">Enquire Now</a></div></div>';
        grid.appendChild(card);
      });
    }

    document.querySelectorAll(".learn-menu, .mobile-learn").forEach(function (menu) {
      COURSE_CATALOG.forEach(function (course) {
        const exists = Array.from(menu.querySelectorAll("a[href]")).some(function (link) {
          return link.getAttribute("href") === course.href;
        });
        if (exists) return;
        const link = document.createElement("a");
        link.href = course.href;
        link.textContent = course.menuName || course.name;
        menu.appendChild(link);
      });
    });

    if (plansTabs) {
      plansTabs.innerHTML = COURSE_CATALOG.map(function (course, index) {
        return '<button type="button" class="plans__tab' + (index === 0 ? ' is-active' : '') + '" data-plan-course="' + esc(course.id) + '" aria-pressed="' + (index === 0 ? 'true' : 'false') + '">' + esc(course.name) + '</button>';
      }).join("");
    }
  })();

  function renderPlans(courseId) {
    const catalogCourse = COURSE_CATALOG.find(function (course) { return course.id === courseId; });
    if (!plansGrid || !catalogCourse) return;
    planCourse = courseId;

    if (plansTabs) {
      plansTabs.querySelectorAll("[data-plan-course]").forEach(function (tab) {
        const on = tab.getAttribute("data-plan-course") === courseId;
        tab.classList.toggle("is-active", on);
        tab.setAttribute("aria-pressed", on ? "true" : "false");
      });
    }

    plansGrid.innerHTML = LEVEL_ORDER.map(function (lv) {
      const p = getPlan(courseId, lv);
      if (p) {
        return '<article class="plan-card plan-card--' + lv + '">' +
          '<p class="plan-card__level">' + esc(p.level) + "</p>" +
          '<h3 class="plan-card__course">' + esc(p.course) + "</h3>" +
          '<p class="plan-card__price">' + rupees(p.price) + "</p>" +
          '<p class="plan-card__duration">' + esc(p.duration) + "</p>" +
          '<button type="button" class="btn btn--primary plan-card__buy" data-buy-course="' + courseId + '" data-buy-level="' + lv + '">Enrol</button>' +
          "<h4>What\u2019s included</h4>" + listHtml(p.features, "plan-card__list") +
          "<h4>Support</h4>" + listHtml(p.support, "plan-card__list") +
          "</article>";
      }
      const stageFeatures = {
        basic: ["Foundations of " + catalogCourse.name, "Core tools and techniques", "Guided practice project"],
        advanced: ["Applied " + catalogCourse.name + " workflows", "More complex techniques", "Extended project work"],
        professional: ["Advanced production techniques", "End-to-end project workflow", "Professional portfolio project"],
      }[lv];
      return '<article class="plan-card plan-card--' + lv + ' plan-card--enquiry">' +
        '<p class="plan-card__level">' + esc(LEVEL_LABEL[lv]) + "</p>" +
        '<h3 class="plan-card__course">' + esc(catalogCourse.name) + "</h3>" +
        '<p class="plan-card__price plan-card__price--enquiry">Ask us for fees</p>' +
        '<p class="plan-card__duration">Course schedule shared on enquiry</p>' +
        '<a class="btn btn--primary plan-card__buy" href="contact.html?interest=' + encodeURIComponent(catalogCourse.name) + '">Enquire Now</a>' +
        "<h4>Level outline</h4>" + listHtml(stageFeatures, "plan-card__list") +
        "</article>";
    }).join("");
  }

  if (plansTabs) {
    plansTabs.addEventListener("click", function (e) {
      const tab = e.target.closest("[data-plan-course]");
      if (tab) renderPlans(tab.getAttribute("data-plan-course"));
    });
  }
  if (plansGrid) {
    plansGrid.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-buy-course]");
      if (btn) openCheckout(btn.getAttribute("data-buy-course"), btn.getAttribute("data-buy-level"), btn);
    });
    const requestedPlan = new URLSearchParams(window.location.search).get("plan");
    renderPlans(COURSE_CATALOG.some(function (course) { return course.id === requestedPlan; }) ? requestedPlan : planCourse);
  }

  /* ---------------------------------------------------------
     E. ROTATING COURSE ADVERTISEMENT
     --------------------------------------------------------- */
  (function initAd() {
    const strip = byId("adStrip");
    const slide = byId("adSlide");
    const catEl = byId("adCat");
    const titleEl = byId("adTitle");
    const priceEl = byId("adPrice");
    const cta = byId("adCta");
    const dots = byId("adDots");
    const closeBtn = byId("adClose");
    if (!strip || !slide || !cta) return;

    try {
      if (window.sessionStorage.getItem("amml_ad_dismissed") === "1") {
        strip.hidden = true;
        return;
      }
    } catch (err) { /* storage unavailable — show the banner */ }

    let index = 0;
    let timer = null;
    let swapToken = 0;

    if (dots) {
      dots.innerHTML = AD_ORDER.map(function (id, i) {
        return '<button type="button" class="ad-strip__dot' + (i === 0 ? " is-active" : "") + '" data-ad-index="' + i + '" aria-label="Show ' + esc(COURSES[id].name) + '"></button>';
      }).join("");
    }

    function paint(i) {
      const id = AD_ORDER[i];
      const c = COURSES[id];
      catEl.textContent = c.name;
      titleEl.textContent = c.adHeadline;
      priceEl.textContent = "Starting at " + rupees(startingPrice(id));
      cta.setAttribute("aria-label", "Explore course: " + c.name);
      if (dots) {
        dots.querySelectorAll(".ad-strip__dot").forEach(function (d, di) {
          d.classList.toggle("is-active", di === i);
        });
      }
    }

    function show(i) {
      index = (i + AD_ORDER.length) % AD_ORDER.length;
      const token = ++swapToken;
      if (reducedMotion) { paint(index); return; }
      slide.classList.add("is-swapping");
      window.setTimeout(function () {
        if (token !== swapToken) return;
        paint(index);
        slide.classList.remove("is-swapping");
      }, 400);
    }

    function start() {
      stop();
      timer = window.setInterval(function () { show(index + 1); }, AD_INTERVAL_MS);
    }
    function stop() {
      if (timer) { window.clearInterval(timer); timer = null; }
    }

    paint(0);
    start();

    // Pause while the visitor is interacting with the banner or the tab is hidden.
    strip.addEventListener("mouseenter", stop);
    strip.addEventListener("mouseleave", start);
    strip.addEventListener("focusin", stop);
    strip.addEventListener("focusout", start);
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stop(); else if (!strip.hidden) start();
    });

    if (dots) {
      dots.addEventListener("click", function (e) {
        const d = e.target.closest("[data-ad-index]");
        if (!d) return;
        show(parseInt(d.getAttribute("data-ad-index"), 10));
      });
    }

    cta.addEventListener("click", function () {
      openCheckout(AD_ORDER[index], "basic", cta);
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        stop();
        strip.hidden = true;
        try { window.sessionStorage.setItem("amml_ad_dismissed", "1"); } catch (err) { /* ignore */ }
      });
    }
  })();

  /* ---------------------------------------------------------
     F. CHECKOUT (3 steps)
     --------------------------------------------------------- */
  const overlay = byId("checkoutOverlay");
  const closeBtn = byId("checkoutClose");
  const form = byId("checkoutForm");
  const mainView = byId("coMain");
  const resultView = byId("coResult");
  const stepsEl = byId("coSteps");
  const courseSel = byId("coCourse");
  const levelSel = byId("coLevel");
  const summaryEl = byId("coSummary");
  const reviewEl = byId("coReview");
  const statusEl = byId("coStatus");
  const backBtn = byId("coBack");
  const nextBtn = byId("coNext");
  const confirmEl = byId("coConfirm");
  const nameEl = byId("coName");
  const emailEl = byId("coEmail");
  const phoneEl = byId("coPhone");

  const state = { step: 1, course: COURSE_ORDER[0], level: "basic", busy: false, trigger: null };

  function currentPlan() { return getPlan(state.course, state.level); }

  if (courseSel) {
    courseSel.innerHTML = COURSE_ORDER.map(function (id) {
      return '<option value="' + id + '">' + esc(COURSES[id].name) + "</option>";
    }).join("");
  }
  if (levelSel) {
    levelSel.innerHTML = LEVEL_ORDER.map(function (id) {
      return '<option value="' + id + '">' + esc(LEVEL_LABEL[id]) + "</option>";
    }).join("");
  }

  function renderSummary() {
    const p = currentPlan();
    if (!p || !summaryEl) return;
    summaryEl.innerHTML =
      '<div class="co-tiles">' +
        '<div class="co-tile"><span class="co-tile__label">Course</span><strong>' + esc(p.course) + "</strong></div>" +
        '<div class="co-tile"><span class="co-tile__label">Level</span><strong>' + esc(p.level) + "</strong></div>" +
        '<div class="co-tile"><span class="co-tile__label">Duration</span><strong>' + esc(p.duration) + "</strong></div>" +
        '<div class="co-tile co-tile--price"><span class="co-tile__label">Price</span><strong>' + rupees(p.price) + "</strong></div>" +
      "</div>" +
      '<div class="co-cols">' +
        "<div><h4>Course features</h4>" + listHtml(p.features, "co-list") + "</div>" +
        "<div><h4>Support included</h4>" + listHtml(p.support, "co-list") + "</div>" +
      "</div>" +
      '<div class="co-cert"><h4>Certificate</h4><p>' + esc(CERTIFICATE_NOTE) + "</p></div>";
  }

  function normalizePhone(value) {
    let d = String(value).replace(/\D/g, "");
    if (d.length === 12 && d.indexOf("91") === 0) d = d.slice(2);
    if (d.length === 11 && d.charAt(0) === "0") d = d.slice(1);
    return d;
  }

  function renderReview() {
    const p = currentPlan();
    if (!p || !reviewEl) return;
    function row(label, val, cls) {
      return '<div class="co-review__row' + (cls || "") + '"><span>' + label + "</span><strong>" + esc(val) + "</strong></div>";
    }
    reviewEl.innerHTML =
      row("Course", p.course) +
      row("Level", p.level) +
      row("Duration", p.duration) +
      row("Student", nameEl.value.trim()) +
      row("Email", emailEl.value.trim()) +
      row("Phone", normalizePhone(phoneEl.value)) +
      row("Total", rupees(p.price), " co-review__row--total");
  }

  function setStatus(msg, type) {
    if (!statusEl) return;
    statusEl.textContent = msg || "";
    statusEl.classList.remove("is-error", "is-info");
    if (type) statusEl.classList.add(type);
  }

  function setFieldError(name, msg) {
    const err = form.querySelector('[data-co-error="' + name + '"]');
    const field = err ? err.closest(".field") : null;
    if (err) err.textContent = msg || "";
    if (field) field.classList.toggle("has-error", !!msg);
  }

  function validateStudent() {
    let ok = true;
    const name = nameEl.value.trim();
    if (name.length < 2 || !/[A-Za-z]/.test(name)) {
      setFieldError("coName", "Please enter the student's full name."); ok = false;
    } else setFieldError("coName", "");

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim())) {
      setFieldError("coEmail", "Please enter a valid email address."); ok = false;
    } else setFieldError("coEmail", "");

    if (!/^[6-9]\d{9}$/.test(normalizePhone(phoneEl.value))) {
      setFieldError("coPhone", "Please enter a valid 10-digit Indian mobile number."); ok = false;
    } else setFieldError("coPhone", "");

    if (!ok) {
      const first = form.querySelector(".field.has-error input");
      if (first) first.focus();
    }
    return ok;
  }

  function setBusy(isBusy, label) {
    state.busy = isBusy;
    nextBtn.disabled = isBusy;
    backBtn.disabled = isBusy;
    if (isBusy && label) nextBtn.textContent = label;
    else updateNav();
  }

  function updateNav() {
    const p = currentPlan();
    backBtn.hidden = state.step === 1;
    if (state.step === 1) nextBtn.textContent = "Continue";
    else if (state.step === 2) nextBtn.textContent = "Continue";
    else nextBtn.textContent = "Proceed to Payment \u00B7 " + rupees(p.price);
  }

  function goToStep(n) {
    state.step = n;
    form.querySelectorAll("[data-co-panel]").forEach(function (panel) {
      panel.hidden = Number(panel.getAttribute("data-co-panel")) !== n;
    });
    stepsEl.querySelectorAll(".steps__item").forEach(function (li, i) {
      li.classList.toggle("is-active", i + 1 === n);
      li.classList.toggle("is-done", i + 1 < n);
      if (i + 1 === n) li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current");
    });
    setStatus("");
    if (n === 3) renderReview();
    updateNav();
    const modalBox = overlay.querySelector(".modal");
    if (modalBox) modalBox.scrollTop = 0;
    const heading = form.querySelector('[data-co-panel="' + n + '"] .co-heading');
    if (heading) heading.focus({ preventScroll: true });
  }

  function syncSelects() {
    courseSel.value = state.course;
    levelSel.value = state.level;
    renderSummary();
  }

  function openCheckout(courseId, levelId, trigger) {
    if (!overlay || !COURSES[courseId]) return;
    if (!getStudentToken()) { location.href = "student/login.html?next=courses"; return; }
    state.course = courseId;
    state.level = LEVEL_ORDER.indexOf(levelId) > -1 ? levelId : "basic";
    state.trigger = trigger || null;
    mainView.hidden = false;
    resultView.hidden = true;
    confirmEl.checked = false;
    syncSelects();
    goToStep(1);
    setBusy(false);

    overlay.classList.add("is-open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeCheckout() {
    if (!overlay || state.busy) return;
    overlay.classList.remove("is-open");
    overlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (state.trigger && typeof state.trigger.focus === "function") state.trigger.focus();
  }

  if (overlay) {
    closeBtn.addEventListener("click", closeCheckout);
    overlay.addEventListener("click", function (e) { if (e.target === overlay) closeCheckout(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && overlay.classList.contains("is-open")) closeCheckout();
    });

    courseSel.addEventListener("change", function () {
      state.course = courseSel.value; renderSummary(); updateNav();
    });
    levelSel.addEventListener("change", function () {
      state.level = levelSel.value; renderSummary(); updateNav();
    });

    [nameEl, emailEl, phoneEl].forEach(function (el) {
      el.addEventListener("input", function () {
        if (el.closest(".field").classList.contains("has-error")) validateStudent();
      });
    });

    backBtn.addEventListener("click", function () { if (state.step > 1 && !state.busy) goToStep(state.step - 1); });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (state.busy) return;
      if (state.step === 1) { goToStep(2); return; }
      if (state.step === 2) { if (validateStudent()) goToStep(3); return; }
      startPayment();
    });
  }

  /* ---------------------------------------------------------
     G. PAYMENT (Razorpay Standard Checkout, server-verified)
     Flow:
       1. POST checkoutEndpoint {courseId, levelId, student}
          -> backend computes the price itself and creates the order
       2. Open Razorpay Checkout with the returned order id
       3. On success POST verifyEndpoint with the three Razorpay values
          -> backend checks the signature using the SECRET key
       4. Success is shown ONLY if the backend replies {verified: true}
     --------------------------------------------------------- */
  function isPaymentConfigured() {
    const k = PAYMENT_CONFIG.keyId;
    return typeof k === "string" && k.length > 0 && k.indexOf("YOUR_") !== 0;
  }

  function loadRazorpayScript() {
    return new Promise(function (resolve, reject) {
      if (window.Razorpay) { resolve(); return; }
      const s = document.createElement("script");
      s.src = PAYMENT_CONFIG.checkoutScriptUrl;
      s.onload = function () { resolve(); };
      s.onerror = function () { reject(new Error("script")); };
      document.head.appendChild(s);
    });
  }

  function postJson(url, body) {
    return fetch(url, {
      method: "POST",
      headers: Object.assign({ "Content-Type": "application/json" }, getStudentToken() ? { Authorization: "Bearer " + getStudentToken() } : {}),
      body: JSON.stringify(body),
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        return { ok: res.ok, status: res.status, data: data };
      });
    });
  }

  function startPayment() {
    const p = currentPlan();
    if (!confirmEl.checked) {
      setStatus("Please confirm that you have reviewed the course details.", "is-error");
      return;
    }
    if (!getStudentToken()) {
      setStatus(IS_LOCAL
        ? "Please log in before purchasing. For local testing, use the deployed AM Motion Lab site or start the local backend first."
        : "Please log in to your student account before purchasing, then reopen this course plan.", "is-error");
      return;
    }
    if (!isPaymentConfigured()) {
      setStatus("Online payment has not been activated yet, so no payment can be taken. Please contact AM Motion Lab to enrol \u2014 details are in the Contact section.", "is-error");
      return;
    }

    const student = {
      name: nameEl.value.trim(),
      email: emailEl.value.trim(),
      phone: normalizePhone(phoneEl.value),
    };

    setBusy(true, "Preparing secure payment\u2026");
    setStatus("Creating your order\u2026", "is-info");

    // The price is NOT sent: the server looks it up from its own catalogue.
    postJson(PAYMENT_CONFIG.checkoutEndpoint, { courseId: p.courseId, levelId: p.levelId, student: student })
      .then(function (r) {
        const order = r.data;
        if (!r.ok) {
          const error = new Error(r.data && r.data.error || "Could not create a secure payment order.");
          error.status = r.status;
          throw error;
        }
        if (!order || !order.orderId) throw new Error("order");
        if (Number(order.amount) !== p.price * 100 || order.currency !== PAYMENT_CONFIG.currency) throw new Error("amount");
        return loadRazorpayScript().then(function () { return order; });
      })
      .then(function (order) { openRazorpay(order, p, student); })
      .catch(function (error) {
        setBusy(false);
        if (error && error.status === 401) {
          setStatus("Your student login has expired. Please log in again, then reopen this course plan. Nothing has been charged.", "is-error");
        } else if (error && error.status === 409) {
          setStatus(error.message, "is-error");
        } else if (IS_LOCAL && error instanceof TypeError) {
          setStatus("The local backend at localhost:3000 is not reachable. Use the deployed AM Motion Lab site or start the local backend. Nothing has been charged.", "is-error");
        } else if (error && error.message === "script") {
          setStatus("Razorpay Checkout could not load. Check your connection and try again. Nothing has been charged.", "is-error");
        } else {
          setStatus("We couldn\u2019t start the payment right now. Nothing has been charged. Please try again, or contact AM Motion Lab to enrol.", "is-error");
        }
      });
  }

  function openRazorpay(order, p, student) {
    const rzp = new window.Razorpay({
      key: PAYMENT_CONFIG.keyId,
      amount: order.amount,
      currency: order.currency,
      order_id: order.orderId,
      name: PAYMENT_CONFIG.businessName,
      description: p.course + " \u2014 " + p.level,
      prefill: { name: student.name, email: student.email, contact: "+91" + student.phone },
      notes: { course: p.course, level: p.level },
      theme: { color: PAYMENT_CONFIG.themeColor },
      modal: {
        ondismiss: function () {
          setBusy(false);
          setStatus("Payment window closed. No payment was completed.", "is-info");
        },
      },
      handler: function (resp) { verifyPayment(resp, p); },
    });
    rzp.on("payment.failed", function (ev) {
      setBusy(false);
      const d = ev && ev.error && ev.error.description;
      setStatus((d ? d + " " : "") + "Payment was not completed. You can try again.", "is-error");
    });
    setStatus("Complete the payment in the secure payment window.", "is-info");
    rzp.open();
  }

  function verifyPayment(resp, p) {
    setBusy(true, "Verifying payment\u2026");
    setStatus("Verifying your payment\u2026 please don\u2019t close this window.", "is-info");

    postJson(PAYMENT_CONFIG.verifyEndpoint, {
      razorpay_order_id: resp.razorpay_order_id,
      razorpay_payment_id: resp.razorpay_payment_id,
      razorpay_signature: resp.razorpay_signature,
    })
      .then(function (r) {
        if (r.ok && r.data && r.data.verified === true) showResult(true, p, resp.razorpay_payment_id);
        else showResult(false, p, resp.razorpay_payment_id);
      })
      .catch(function () { showResult(false, p, resp.razorpay_payment_id); });
  }

  function showResult(success, p, paymentId) {
    state.busy = false;
    mainView.hidden = true;
    resultView.hidden = false;
    const okIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    const warnIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 7v6M12 17h.01"/></svg>';
    resultView.innerHTML = success
      ? '<div class="co-result__icon co-result__icon--ok">' + okIcon + "</div>" +
        "<h3>Payment verified</h3>" +
        "<p>Your payment for <strong>" + esc(p.course) + " \u2014 " + esc(p.level) + "</strong> has been verified.</p>" +
        '<span class="co-result__ref">Payment ID: ' + esc(paymentId) + "</span><br>" +
        '<button type="button" class="btn btn--primary" id="coOpenCourse">Open my course</button>'
      : '<div class="co-result__icon co-result__icon--warn">' + warnIcon + "</div>" +
        "<h3>We couldn\u2019t verify your payment</h3>" +
        "<p>Your payment could not be confirmed automatically. If money was deducted, please contact AM Motion Lab with the payment ID below \u2014 do not pay again.</p>" +
        '<span class="co-result__ref">Payment ID: ' + esc(paymentId) + "</span><br>" +
        '<button type="button" class="btn btn--ghost" id="coDone">Close</button>';
    const done = byId("coDone");
    const openCourse = byId("coOpenCourse");
    if (done) done.addEventListener("click", closeCheckout);
    if (openCourse) openCourse.addEventListener("click", function () {
      window.location.href = "student/course.html?course=" + encodeURIComponent(p.courseId) + "&level=" + encodeURIComponent(p.levelId);
    });
    if (done) done.focus();
    if (openCourse) openCourse.focus();
  }
})();
