(function () {
  "use strict";

  const WHATSAPP_NUMBER = "447440665880";
  const DISPLAY_PHONE = "07440 665880";

  // Elements
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");
  const toastEl = document.getElementById("toast");
  const quoteForm = document.getElementById("quoteForm");
  const formError = document.getElementById("formError");
  const formSuccess = document.getElementById("formSuccess");
  const formSuccessMsg = document.getElementById("formSuccessMsg");
  const successWhatsappBtn = document.getElementById("successWhatsappBtn");
  const resetFormBtn = document.getElementById("resetFormBtn");

  const serviceSelect = document.getElementById("serviceType");
  const postcodeInput = document.getElementById("clientPostcode");
  const detailsInput = document.getElementById("projectDetails");
  const clientNameInput = document.getElementById("clientName");
  const clientPhoneInput = document.getElementById("clientPhone");

  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Toast helper
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3000);
  }

  // Mobile Menu Toggle
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      mobileNav.hidden = isOpen;
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileNav.hidden = true;
      });
    });
  }

  // Desktop Services Dropdown Toggle (click/touch support)
  document.querySelectorAll(".nav-dropdown").forEach((dropdown) => {
    const toggle = dropdown.querySelector(".nav-dropdown__toggle");
    if (!toggle) return;
    toggle.addEventListener("click", (e) => {
      e.preventDefault();
      const willOpen = !dropdown.classList.contains("is-open");
      dropdown.classList.toggle("is-open", willOpen);
      toggle.setAttribute("aria-expanded", String(willOpen));
    });
  });

  document.addEventListener("click", (e) => {
    document.querySelectorAll(".nav-dropdown.is-open").forEach((dropdown) => {
      if (!dropdown.contains(e.target)) {
        dropdown.classList.remove("is-open");
        const toggle = dropdown.querySelector(".nav-dropdown__toggle");
        if (toggle) toggle.setAttribute("aria-expanded", "false");
      }
    });
  });

  // Mobile Menu Services Accordion Toggle
  document.querySelectorAll(".mobile-nav__group-title").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("aria-controls");
      const list = targetId ? document.getElementById(targetId) : null;
      const expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!expanded));
      if (list) list.hidden = expanded;
      const arrow = btn.querySelector("span");
      if (arrow) arrow.textContent = expanded ? "+" : "−";
    });
  });

  // Copy Phone Number buttons
  document.querySelectorAll(".copy-phone-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const phone = btn.getAttribute("data-phone") || "07440665880";
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(phone);
          showToast(`Phone number ${DISPLAY_PHONE} copied!`);
        } else {
          const temp = document.createElement("textarea");
          temp.value = phone;
          temp.style.position = "fixed";
          temp.style.opacity = "0";
          document.body.appendChild(temp);
          temp.select();
          document.execCommand("copy");
          document.body.removeChild(temp);
          showToast(`Phone number ${DISPLAY_PHONE} copied!`);
        }
      } catch (_err) {
        showToast(`Call Shafiq on ${DISPLAY_PHONE}`);
      }
    });
  });

  // Service Card -> Pre-fill Quote Form
  document.querySelectorAll(".service-quote-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const selectedService = btn.getAttribute("data-service");
      if (quoteForm && formSuccess) {
        quoteForm.hidden = false;
        formSuccess.hidden = true;
      }
      if (serviceSelect && selectedService) {
        serviceSelect.value = selectedService;
      }
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
      }
      if (clientNameInput) {
        setTimeout(() => clientNameInput.focus({ preventScroll: true }), 450);
      }
      showToast(`Selected "${selectedService}" — complete your free quote below.`);
    });
  });

  // Interactive Quick Project Planner
  const plannerState = {
    service: "Fencing Installation",
    size: "Medium Garden Project",
    area: "Luton (LU1)",
  };

  const plannerSummaryText = document.getElementById("plannerSummaryText");
  const plannerWhatsappLink = document.getElementById("plannerWhatsappLink");
  const applyPlannerBtn = document.getElementById("applyPlannerBtn");

  function buildPlannerBrief() {
    return `${plannerState.size} — ${plannerState.service} in ${plannerState.area}. Requesting a free site visit & quote from Shafiq.`;
  }

  function updatePlannerUI() {
    const brief = buildPlannerBrief();
    if (plannerSummaryText) {
      plannerSummaryText.textContent = brief;
    }
    if (plannerWhatsappLink) {
      const msg = `Hello Shafiq (Green Garden Construction Ltd), I would like a free quote:\n• Service: ${plannerState.service}\n• Job Size: ${plannerState.size}\n• Area: ${plannerState.area}`;
      plannerWhatsappLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    }
  }

  function bindChipGroup(groupId, key) {
    const group = document.getElementById(groupId);
    if (!group) return;
    group.querySelectorAll(".chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        group.querySelectorAll(".chip").forEach((c) => c.classList.remove("is-active"));
        chip.classList.add("is-active");
        plannerState[key] = chip.getAttribute("data-value") || chip.textContent.trim();
        updatePlannerUI();
      });
    });
  }

  bindChipGroup("plannerServices", "service");
  bindChipGroup("plannerSize", "size");
  bindChipGroup("plannerArea", "area");
  updatePlannerUI();

  if (applyPlannerBtn) {
    applyPlannerBtn.addEventListener("click", () => {
      if (quoteForm && formSuccess) {
        quoteForm.hidden = false;
        formSuccess.hidden = true;
      }
      if (serviceSelect) {
        serviceSelect.value = plannerState.service;
      }
      if (postcodeInput && !postcodeInput.value.trim()) {
        postcodeInput.value = plannerState.area;
      }
      if (detailsInput) {
        detailsInput.value = `Job size: ${plannerState.size}.\nArea: ${plannerState.area}.\nPlease contact me to arrange a free site visit and quote for ${plannerState.service}.`;
      }
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
      }
      showToast("Project brief added to the quote form!");
    });
  }

  // Quote Form Validation & Inline Submission
  if (quoteForm) {
    quoteForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (formError) {
        formError.hidden = true;
        formError.textContent = "";
      }

      const name = clientNameInput ? clientNameInput.value.trim() : "";
      const phone = clientPhoneInput ? clientPhoneInput.value.trim() : "";
      const postcode = postcodeInput ? postcodeInput.value.trim() : "";
      const service = serviceSelect ? serviceSelect.value.trim() : "";
      const details = detailsInput ? detailsInput.value.trim() : "";

      if (!name || !phone || !postcode || !service || !details) {
        if (formError) {
          formError.textContent = "Please complete all required fields so Shafiq can prepare an accurate quote.";
          formError.hidden = false;
        }
        return;
      }

      const waText = [
        "Hello Shafiq (Green Garden Construction Ltd),",
        "I would like to request a free quote:",
        `• Name: ${name}`,
        `• Phone: ${phone}`,
        `• Area / Postcode: ${postcode}`,
        `• Service: ${service}`,
        `• Details: ${details}`,
      ].join("\n");

      if (successWhatsappBtn) {
        successWhatsappBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`;
      }
      if (formSuccessMsg) {
        formSuccessMsg.textContent = `Thank you, ${name}! Your ${service} enquiry for ${postcode} is ready. Tap WhatsApp below to message Shafiq directly or call ${DISPLAY_PHONE}.`;
      }

      quoteForm.hidden = true;
      if (formSuccess) {
        formSuccess.hidden = false;
      }
      showToast("Quote request prepared for Shafiq!");
    });
  }

  if (resetFormBtn && quoteForm && formSuccess) {
    resetFormBtn.addEventListener("click", () => {
      quoteForm.hidden = false;
      formSuccess.hidden = true;
    });
  }

  // Real Work Gallery Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxDesc = document.getElementById("lightboxDesc");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxBackdrop = document.getElementById("lightboxBackdrop");

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-lightbox-src]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      if (!lightbox || !lightboxImg) return;
      const src = trigger.getAttribute("data-lightbox-src") || "";
      const title = trigger.getAttribute("data-lightbox-title") || "";
      const desc = trigger.getAttribute("data-lightbox-desc") || "";
      lightboxImg.src = src;
      lightboxImg.alt = title;
      if (lightboxTitle) lightboxTitle.textContent = title;
      if (lightboxDesc) lightboxDesc.textContent = desc;
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
    });
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", closeLightbox);

  // Google Reviews Modal
  const reviewsModal = document.getElementById("reviewsModal");
  const reviewsModalClose = document.getElementById("reviewsModalClose");
  const reviewsModalBackdrop = document.getElementById("reviewsModalBackdrop");
  const reviewsModalQuoteBtn = document.getElementById("reviewsModalQuoteBtn");

  function closeReviewsModal() {
    if (!reviewsModal) return;
    reviewsModal.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-open-reviews]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!reviewsModal) return;
      reviewsModal.hidden = false;
      document.body.style.overflow = "hidden";
    });
  });

  if (reviewsModalClose) reviewsModalClose.addEventListener("click", closeReviewsModal);
  if (reviewsModalBackdrop) reviewsModalBackdrop.addEventListener("click", closeReviewsModal);
  if (reviewsModalQuoteBtn) reviewsModalQuoteBtn.addEventListener("click", closeReviewsModal);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightbox && !lightbox.hidden) closeLightbox();
      if (reviewsModal && !reviewsModal.hidden) closeReviewsModal();
    }
  });

  // Hide sticky header & floating WhatsApp bar while scrolling; reappear smoothly when scroll stops
  const siteHeader = document.querySelector(".site-header");
  const floatingBar = document.querySelector(".mobile-bar");
  let scrollStopTimer = null;
  let lastScrollY = window.scrollY || 0;

  function setChromeHidden(hidden) {
    if (siteHeader) {
      siteHeader.classList.toggle("is-scroll-hidden", hidden);
    }
    if (floatingBar) {
      floatingBar.classList.toggle("is-scroll-hidden", hidden);
    }
  }

  window.addEventListener(
    "scroll",
    () => {
      const currentY = window.scrollY || 0;
      const menuOpen = menuToggle && menuToggle.getAttribute("aria-expanded") === "true";
      const modalOpen =
        (lightbox && !lightbox.hidden) || (reviewsModal && !reviewsModal.hidden);

      if (menuOpen || modalOpen || currentY <= 12) {
        if (scrollStopTimer) clearTimeout(scrollStopTimer);
        setChromeHidden(false);
        lastScrollY = currentY;
        return;
      }

      if (Math.abs(currentY - lastScrollY) > 4) {
        setChromeHidden(true);
      }
      lastScrollY = currentY;

      if (scrollStopTimer) clearTimeout(scrollStopTimer);
      scrollStopTimer = setTimeout(() => {
        setChromeHidden(false);
      }, 240);
    },
    { passive: true }
  );
})();
