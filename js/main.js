/**
 * Portfolio interactive behavior:
 * - Sticky header scroll state, reading progress bar & active section tracking
 * - Accessible mobile navigation drawer
 * - Dynamic rendering & filtering for projects, skills, and certifications
 * - Subtle pointer sheen and staggered scroll-reveal animations
 */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA || {};

  const ICONS = {
    github: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>`,
    external: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`
  };

  let revealObserver = null;

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = String(text ?? "");
    return div.innerHTML;
  }

  function observeReveals(scope = document) {
    const targets = scope.querySelectorAll("[data-reveal]:not(.is-visible)");
    if (!targets.length) return;

    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.06, rootMargin: "0px 0px -20px 0px" }
      );
    }

    targets.forEach((el) => revealObserver.observe(el));
  }

  function attachCardSpotlight(scope = document) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    scope.querySelectorAll(".card, .project-card").forEach((card) => {
      if (card.dataset.spotlightBound) return;
      card.dataset.spotlightBound = "1";
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });
  }

  function renderProjectMedia(project) {
    if (project.screenshot) {
      return `
        <div class="project-media">
          <img
            src="${escapeHtml(project.screenshot)}"
            alt="${escapeHtml(project.screenshotAlt || project.name)}"
            loading="lazy"
          >
        </div>
      `;
    }

    const steps = (project.pipelinePreview || []).map((step, index) => {
      const arrow = index < project.pipelinePreview.length - 1
        ? `<span class="pipeline-arrow" aria-hidden="true">→</span>`
        : "";
      return `<span class="pipeline-node">${escapeHtml(step)}</span>${arrow}`;
    }).join("");

    return `
      <div class="project-media">
        <div class="project-pipeline" aria-hidden="true">
          <span class="pipeline-kicker">${escapeHtml(project.categoryLabel)}</span>
          <div class="pipeline-steps">${steps}</div>
        </div>
      </div>
    `;
  }

  function renderProjectActions(project) {
    const githubLink = project.githubUrl
      ? `<a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="project-link">${ICONS.github}<span>GitHub</span></a>`
      : "";

    const liveLink = project.liveUrl
      ? `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="project-link project-link-primary">${ICONS.external}<span>Live Demo</span></a>`
      : "";

    return `<div class="project-actions">${githubLink}${liveLink}</div>`;
  }

  function renderProjectCard(project, isFeatured, index) {
    const featuresHtml = isFeatured && Array.isArray(project.features)
      ? `<ul class="project-features">${project.features.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}</ul>`
      : "";

    const stackHtml = (project.stack || [])
      .map((tech) => `<span class="tag">${escapeHtml(tech)}</span>`)
      .join("");

    const delay = Math.min((index % 3) * 65, 195);

    const badgeLabel = project.badgeText || "Featured";
    const cardClasses = [
      "project-card",
      isFeatured ? "project-card-featured" : "project-card-compact",
      project.isSpotlight ? "project-card-spotlight" : ""
    ].filter(Boolean).join(" ");

    return `
      <article class="${cardClasses}" data-reveal style="--reveal-delay:${delay}ms">
        ${renderProjectMedia(project)}
        <div class="project-body">
          <div class="project-meta">
            <span class="project-kicker">${escapeHtml(project.categoryLabel)}</span>
            ${isFeatured ? `<span class="featured-badge">${escapeHtml(badgeLabel)}</span>` : ""}
          </div>
          <h3 class="project-title">${escapeHtml(project.name)}</h3>
          <p class="project-desc">${escapeHtml(project.description)}</p>
          ${featuresHtml}
          <div class="tag-row">${stackHtml}</div>
          ${renderProjectActions(project)}
        </div>
      </article>
    `;
  }

  function renderProjects(filter, immediateReveal = false) {
    const featuredContainer = document.getElementById("featured-projects-grid");
    const gridContainer = document.getElementById("projects-grid");
    if (!featuredContainer || !gridContainer) return;

    const matches = (item) => filter === "all" || (item.categories || []).includes(filter);

    const featured = (DATA.featuredProjects || []).filter(matches);
    const regular = (DATA.projects || []).filter(matches);

    featuredContainer.innerHTML = featured.map((p, i) => renderProjectCard(p, true, i)).join("");
    featuredContainer.hidden = featured.length === 0;

    gridContainer.innerHTML = regular.map((p, i) => renderProjectCard(p, false, i)).join("");
    gridContainer.hidden = regular.length === 0;

    if (immediateReveal) {
      featuredContainer.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-visible"));
      gridContainer.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-visible"));
    } else {
      observeReveals(featuredContainer);
      observeReveals(gridContainer);
    }

    attachCardSpotlight(featuredContainer);
    attachCardSpotlight(gridContainer);
  }

  function renderSkills() {
    const container = document.getElementById("skills-grid");
    if (!container) return;

    container.innerHTML = (DATA.skills || []).map((group, i) => `
      <article class="skill-card card" data-reveal style="--reveal-delay:${(i % 3) * 65}ms">
        <h3 class="skill-group-title">${escapeHtml(group.group)}</h3>
        <div class="skill-tags">
          ${(group.items || []).map((item) => `<span class="skill-tag">${escapeHtml(item)}</span>`).join("")}
        </div>
      </article>
    `).join("");

    observeReveals(container);
    attachCardSpotlight(container);
  }

  let currentCertFilter = "all";
  let showAllCerts = false;
  const INITIAL_CERT_LIMIT = 6;

  function renderCertifications(immediateReveal = false) {
    const container = document.getElementById("certifications-grid");
    const toggleBtn = document.getElementById("toggle-certs-btn");
    if (!container) return;

    const allCerts = DATA.certifications || [];
    const filtered = currentCertFilter === "all"
      ? allCerts
      : allCerts.filter((cert) => cert.category === currentCertFilter);

    const shouldTruncate = currentCertFilter === "all" && !showAllCerts && filtered.length > INITIAL_CERT_LIMIT;
    const visibleCerts = shouldTruncate ? filtered.slice(0, INITIAL_CERT_LIMIT) : filtered;

    container.innerHTML = visibleCerts.map((cert, i) => {
      const dateMarkup = cert.issueDate
        ? `<span class="cert-date">${escapeHtml(cert.issueDate)}</span>`
        : "";

      const metaLeft = cert.validity || cert.credentialId || "";
      const actionLink = cert.verificationUrl || cert.certificateFile;
      const actionMarkup = actionLink
        ? `<a href="${escapeHtml(actionLink)}" target="_blank" rel="noopener noreferrer" class="project-link project-link-primary">${ICONS.external}<span>View Certificate</span></a>`
        : "";

      const footerMarkup = (metaLeft || actionMarkup)
        ? `<div class="cert-meta-footer"><span>${escapeHtml(metaLeft)}</span>${actionMarkup}</div>`
        : "";

      return `
        <article class="cert-card card" data-reveal style="--reveal-delay:${(i % 3) * 60}ms">
          <div class="cert-top">
            <span class="cert-issuer">${escapeHtml(cert.issuer)}</span>
            ${dateMarkup}
          </div>
          <h3 class="cert-title">${escapeHtml(cert.name)}</h3>
          <p class="cert-summary">${escapeHtml(cert.summary)}</p>
          ${footerMarkup}
        </article>
      `;
    }).join("");

    if (immediateReveal) {
      container.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-visible"));
    } else {
      observeReveals(container);
    }

    attachCardSpotlight(container);

    if (toggleBtn) {
      if (currentCertFilter === "all" && filtered.length > INITIAL_CERT_LIMIT) {
        toggleBtn.hidden = false;
        toggleBtn.textContent = showAllCerts
          ? "Show fewer certifications"
          : `Show all ${filtered.length} certifications`;
      } else {
        toggleBtn.hidden = true;
      }
    }
  }

  function setupFilterTabs(containerSelector, attrName, onSelect) {
    const container = document.querySelector(containerSelector);
    if (!container) return;

    container.addEventListener("click", (event) => {
      const btn = event.target.closest("button[data-" + attrName + "]");
      if (!btn) return;

      const value = btn.getAttribute("data-" + attrName);
      container.querySelectorAll(".filter-btn").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });

      onSelect(value);
    });
  }

  function setupNavigation() {
    const header = document.getElementById("site-header");
    const progressEl = document.getElementById("scroll-progress");
    const menuToggle = document.getElementById("menu-toggle");
    const mobileNav = document.getElementById("mobile-nav");
    const allNavLinks = document.querySelectorAll(".nav-link, .mobile-nav-link");

    const onScroll = () => {
      const scrollTop = window.scrollY;
      if (header) {
        header.classList.toggle("is-scrolled", scrollTop > 12);
      }
      if (progressEl) {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const pct = maxScroll > 0 ? Math.min(100, (scrollTop / maxScroll) * 100) : 0;
        progressEl.style.width = `${pct.toFixed(1)}%`;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const setMobileOpen = (open) => {
      if (!menuToggle || !mobileNav) return;
      menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
      menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
      mobileNav.hidden = !open;
    };

    if (menuToggle && mobileNav) {
      menuToggle.addEventListener("click", () => {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        setMobileOpen(!isOpen);
      });

      mobileNav.addEventListener("click", (event) => {
        if (event.target.closest("a")) {
          setMobileOpen(false);
        }
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !mobileNav.hidden) {
          setMobileOpen(false);
          menuToggle.focus();
        }
      });
    }

    const sections = document.querySelectorAll("main section[id]");
    if ("IntersectionObserver" in window && sections.length) {
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute("id");
            allNavLinks.forEach((link) => {
              const href = link.getAttribute("href");
              link.classList.toggle("is-active", href === `#${id}`);
            });
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach((section) => sectionObserver.observe(section));
    }
  }

  function setupCopyEmail() {
    const copyBtn = document.getElementById("copy-email-btn");
    if (!copyBtn) return;

    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.getAttribute("data-email");
      const labelEl = copyBtn.querySelector("span");
      if (!email || !labelEl) return;

      const original = labelEl.textContent;
      try {
        await navigator.clipboard.writeText(email);
        labelEl.textContent = "Email Copied";
      } catch {
        labelEl.textContent = email;
      }

      setTimeout(() => {
        labelEl.textContent = original;
      }, 2200);
    });
  }

  function init() {
    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    renderProjects("all", false);
    renderSkills();
    renderCertifications(false);

    setupFilterTabs("#project-filters", "filter", (filter) => {
      renderProjects(filter, true);
    });

    setupFilterTabs("#cert-filters", "cert-filter", (filter) => {
      currentCertFilter = filter;
      renderCertifications(true);
    });

    const toggleCertsBtn = document.getElementById("toggle-certs-btn");
    if (toggleCertsBtn) {
      toggleCertsBtn.addEventListener("click", () => {
        showAllCerts = !showAllCerts;
        renderCertifications(true);
      });
    }

    setupNavigation();
    observeReveals(document);
    attachCardSpotlight(document);
    setupCopyEmail();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
