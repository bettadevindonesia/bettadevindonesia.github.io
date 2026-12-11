/*
 * Betta Dev Indonesia - main.js
 * Vanilla JS, loaded with `defer`. Every feature is progressive
 * enhancement: without JS the site remains fully readable.
 */
(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Mobile navigation ---------- */
  var navToggle = document.querySelector("[data-nav-toggle]");
  var mobileNav = document.querySelector("[data-mobile-nav]");
  if (navToggle && mobileNav) {
    var navIcon = navToggle.querySelector("use");
    function setNav(open) {
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Tutup menu navigasi" : "Buka menu navigasi");
      mobileNav.classList.toggle("hidden", !open);
      if (navIcon) navIcon.setAttribute("href", open ? "#icon-close" : "#icon-menu");
    }
    navToggle.addEventListener("click", function () {
      setNav(navToggle.getAttribute("aria-expanded") !== "true");
    });
    mobileNav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setNav(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
        setNav(false);
        navToggle.focus();
      }
    });
  }

  /* ---------- Card cursor spotlight (fine pointers only) ---------- */
  if (!prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".card").forEach(function (card) {
      card.addEventListener("pointermove", function (event) {
        var rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", (event.clientX - rect.left) + "px");
        card.style.setProperty("--my", (event.clientY - rect.top) + "px");
      });
    });
  }

  /* ---------- Scroll reveal (respects reduced motion) ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length && !prefersReducedMotion && "IntersectionObserver" in window) {
    // Stagger siblings: each reveal runs 70ms after the previous one
    // in the same parent (capped), instead of everything at once.
    var siblingCounts = new Map();
    revealEls.forEach(function (el) {
      var parent = el.parentElement;
      var index = siblingCounts.get(parent) || 0;
      siblingCounts.set(parent, index + 1);
      el.style.transitionDelay = Math.min(index * 70, 350) + "ms";
    });
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Insights category filter ---------- */
  var filterButtons = document.querySelectorAll("[data-filter]");
  var filterCards = document.querySelectorAll("[data-card-grid] [data-category]");
  var filterCount = document.querySelector("[data-filter-count]");
  if (filterButtons.length && filterCards.length) {
    function applyFilter(slug) {
      var visible = 0;
      filterCards.forEach(function (card) {
        var show = slug === "all" || card.getAttribute("data-category") === slug;
        card.hidden = !show;
        if (show) visible += 1;
      });
      if (filterCount) {
        filterCount.textContent = visible + " artikel ditampilkan";
      }
    }
    filterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        filterButtons.forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
        button.setAttribute("aria-pressed", "true");
        applyFilter(button.getAttribute("data-filter"));
      });
    });
    // Support deep links like /insights/#databases
    var hash = window.location.hash.replace("#", "").trim();
    if (hash) {
      var match = document.querySelector('[data-filter="' + hash + '"]');
      if (match) match.click();
    }
  }

  /* ---------- Article table of contents + scrollspy ---------- */
  var tocNav = document.querySelector("[data-toc]");
  var tocWrap = document.querySelector("[data-toc-wrap]");
  var articleBody = document.querySelector("[data-article-body]");
  if (tocNav && tocWrap && articleBody) {
    var headings = articleBody.querySelectorAll("h2, h3");
    if (headings.length >= 2) {
      var usedIds = {};
      var tocList = document.createElement("ul");
      headings.forEach(function (heading, index) {
        if (!heading.id) {
          var base = heading.textContent.trim().toLowerCase()
            .replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-") || "bagian-" + (index + 1);
          var id = base;
          var suffix = 2;
          while (usedIds[id]) { id = base + "-" + suffix; suffix += 1; }
          heading.id = id;
        }
        usedIds[heading.id] = true;
        var li = document.createElement("li");
        var link = document.createElement("a");
        link.href = "#" + heading.id;
        link.textContent = heading.textContent.trim();
        link.className = "toc-link" + (heading.tagName === "H3" ? " toc-h3" : "");
        link.setAttribute("data-toc-link", heading.id);
        li.appendChild(link);
        tocList.appendChild(li);
      });
      tocNav.appendChild(tocList);
      tocWrap.hidden = false;

      if ("IntersectionObserver" in window && !prefersReducedMotion) {
        var tocObserver = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              tocNav.querySelectorAll(".toc-link").forEach(function (link) {
                link.classList.toggle("is-active", link.getAttribute("data-toc-link") === entry.target.id);
              });
            }
          });
        }, { rootMargin: "-80px 0px -70% 0px" });
        headings.forEach(function (heading) { tocObserver.observe(heading); });
      }
    }
  }

  /* ---------- Contact form ---------- */
  var form = document.querySelector("[data-contact-form]");
  if (form) {
    // Preselect inquiry intent from contextual CTAs: ?intent=education|software|...
    var intentMap = {
      software: "Software Development",
      consultation: "Technical Consultation",
      education: "Education Partnership",
      workshop: "Workshop & Training",
      general: "General Inquiry"
    };
    var intentParam = new URLSearchParams(window.location.search).get("intent");
    var categorySelect = form.querySelector("[name='inquiry_category']");
    if (intentParam && intentMap[intentParam] && categorySelect) {
      categorySelect.value = intentMap[intentParam];
    }

    var mode = form.getAttribute("data-mode") || "unconfigured";
    var alertBox = document.querySelector("[data-form-alert]");
    form.addEventListener("submit", function (event) {
      if (mode === "external") {
        return; // Native POST to the configured form service.
      }
      event.preventDefault();
      var email = form.getAttribute("data-contact-email") || "";
      if (mode === "mailto" && email) {
        var data = new FormData(form);
        var subject = "[Website] " + (data.get("inquiry_category") || "General Inquiry") +
          " - " + (data.get("name") || "Pengunjung");
        var body = "Nama: " + (data.get("name") || "") + "\n" +
          "Email: " + (data.get("email") || "") + "\n" +
          "Organisasi: " + (data.get("organization") || "-") + "\n" +
          "Kategori: " + (data.get("inquiry_category") || "") + "\n\n" +
          (data.get("message") || "");
        window.location.href = "mailto:" + email +
          "?subject=" + encodeURIComponent(subject) +
          "&body=" + encodeURIComponent(body);
        return;
      }
      // WhatsApp mode: open WhatsApp with the inquiry prefilled.
      if (mode === "whatsapp") {
        var data = new FormData(form);
        var digits = form.getAttribute("data-whatsapp-number") || "";
        if (!digits) {
          // No admin configured: never silently drop the message.
          if (alertBox) {
            alertBox.hidden = false;
            alertBox.setAttribute("tabindex", "-1");
            alertBox.focus();
          }
          return;
        }
        var text = "Nama: " + (data.get("name") || "-") + "\n" +
          "Email: " + (data.get("email") || "-") + "\n" +
          "Organisasi: " + (data.get("organization") || "-") + "\n" +
          "Kategori: " + (data.get("inquiry_category") || "") + "\n\n" +
          (data.get("message") || "");
        window.location.href = "https://wa.me/" + digits +
          "?text=" + encodeURIComponent(text);
        return;
      }
      // Unconfigured: never silently drop the message.
      if (alertBox) {
        alertBox.hidden = false;
        alertBox.setAttribute("tabindex", "-1");
        alertBox.focus();
      }
    });
  }
})();
