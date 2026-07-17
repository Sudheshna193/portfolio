/* ═══════════════════════════════════════════════════════════════
   PORTFOLIO — Main JavaScript
   ═══════════════════════════════════════════════════════════════ */

const { personal, skills, internships, projects, publications, certificates, education } = PORTFOLIO;

// ─── Icons (inline SVG strings) ───
const icons = {
  github: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.395-.135-.345-.72-1.395-1.23-1.665-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>`,
  linkedin: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,
  twitter: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
  mail: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 7l-10 7L2 7"/></svg>`,
  phone: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>`,
  location: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  external: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  code: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
};

// ─── Populate Personal Info ───
function initPersonal() {
  document.title = `${personal.name} | Portfolio`;
  document.getElementById("nav-logo").textContent = personal.name.split(" ")[0];
  document.getElementById("hero-name").textContent = personal.name;
  document.getElementById("hero-title").textContent = personal.title;
  document.getElementById("hero-tagline").textContent = personal.tagline;
  document.getElementById("about-bio").textContent = personal.bio.trim();
  document.getElementById("footer-name").textContent = personal.name;
  document.getElementById("year").textContent = new Date().getFullYear();

  const resumeBtn = document.getElementById("resume-btn");
  resumeBtn.href = personal.resume;

  // Social links
  const socialContainer = document.getElementById("hero-social");
  const socialMap = {
    github: icons.github,
    linkedin: icons.linkedin,
    mail: icons.mail,
    twitter: icons.twitter,
  };

  Object.entries(PORTFOLIO.personal.social).forEach(([key, url]) => {
    if (!url) return;
    const a = document.createElement("a");
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.setAttribute("aria-label", key);
    a.innerHTML = socialMap[key] || icons.external;
    socialContainer.appendChild(a);
  });

  // About meta
  const metaContainer = document.getElementById("about-meta");
  const metaItems = [
    { icon: icons.mail, text: personal.email },
    { icon: icons.phone, text: personal.phone },
    { icon: icons.location, text: personal.location },
  ];
  metaItems.forEach(({ icon, text }) => {
    if (!text || text.includes("XXXXX")) return;
    metaContainer.innerHTML += `<div class="meta-item">${icon}<span>${text}</span></div>`;
  });

  // Contact links
  const contactLinks = document.getElementById("contact-links");
  contactLinks.innerHTML = `
    <a href="mailto:${personal.email}" class="contact-link">${icons.mail} ${personal.email}</a>
    ${personal.phone && !personal.phone.includes("XXXXX") ? `<a href="tel:${personal.phone.replace(/\s/g, "")}" class="contact-link">${icons.phone} ${personal.phone}</a>` : ""}
    <span class="contact-link">${icons.location} ${personal.location}</span>
  `;
}

// ─── Hero Stats (computed from real data, not hardcoded) ───
function initHeroStats() {
  const container = document.getElementById("hero-stats");
  if (!container) return;

  const cgpaMatch = education.length ? education[0].gpa.match(/[\d.]+/) : null;
  const achievements = PORTFOLIO.achievements || [];

  const certAndAchievementCount = certificates.length + achievements.length;
  const certDisplay = certAndAchievementCount >= 10
    ? `${Math.floor(certAndAchievementCount / 5) * 5}+`
    : `${certAndAchievementCount}`;

  const stats = [
    { number: cgpaMatch ? cgpaMatch[0] : "—", label: "CGPA" },
    { number: `${projects.length}+`, label: "Projects Built" },
    { number: `${internships.length}`, label: "Internships" },
    { number: `${publications.length}`, label: "Publications" },
    { number: certDisplay, label: "Certifications & Achievements" },
  ];

  container.innerHTML = stats
    .map(
      (s) => `
        <div class="stat-card">
          <div class="stat-number">${s.number}</div>
          <div class="stat-label">${s.label}</div>
        </div>
      `
    )
    .join("");
}

// ─── Skills ───
function initSkills() {
  const container = document.getElementById("skills-list");
  container.innerHTML = "";
  container.style.display = "grid";
  container.style.gridTemplateColumns = "1fr 1fr"; // Two columns
  container.style.gap = "2rem";

  skills.forEach((group) => {
    container.innerHTML += `
      <div class="skill-group">
        <h4 style="color: var(--accent); margin-bottom: 0.75rem; font-size: 0.9rem; text-transform: uppercase;">${group.category}</h4>
        <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
          ${group.items.map(item => `
            <span class="skill-tag">
              ${item}
            </span>
          `).join("")}
        </div>
      </div>
    `;
  });
}

// ─── Education ───
function initEducation() {
  const container = document.getElementById("education-block");
  if (!education.length) return;
  education.forEach((edu) => {
    container.innerHTML += `
      <div class="edu-item">
        <h4>${edu.degree}</h4>
        <p class="edu-inst">${edu.institution}</p>
        <p class="edu-period">${edu.period}${edu.gpa ? ` · ${edu.gpa}` : ""}</p>
        ${edu.highlights ? `<p class="edu-highlights">${edu.highlights.join(" · ")}</p>` : ""}
      </div>
    `;
  });
}

// ─── Timeline (Internships) ───
function initTimeline() {
  const container = document.getElementById("timeline");
  if (!internships.length) {
    container.innerHTML = `<p class="empty-state">Internship details coming soon.</p>`;
    return;
  }
  internships.forEach((item) => {
    container.innerHTML += `
      <div class="timeline-item reveal">
        <div class="timeline-dot"></div>
        <div class="timeline-card">
          <h3 class="timeline-role">${item.role}</h3>
          <p class="timeline-company">${item.company}</p>
          <p class="timeline-meta">${item.period} · ${item.location}</p>
          <p class="timeline-desc">${item.description}</p>
          ${item.highlights ? `<ul class="timeline-highlights">${item.highlights.map((h) => `<li>${h}</li>`).join("")}</ul>` : ""}
          <div class="tech-tags">${item.tech.map((t) => `<span class="tech-tag">${t}</span>`).join("")}</div>
        </div>
      </div>
    `;
  });
}

// ─── Projects ───
function initProjects() {
  const container = document.getElementById("projects-grid");
  if (!projects.length) {
    container.innerHTML = `<p class="empty-state">Projects coming soon.</p>`;
    return;
  }
  projects.forEach((project) => {
    const featuredClass = project.featured ? "featured" : "";
    container.innerHTML += `
      <article class="project-card ${featuredClass} reveal">
        <div class="project-image">
          <img src="${project.image}" alt="${project.title} screenshot" loading="lazy"
            onerror="this.src='https://placehold.co/800x500/111113/e8a849?text=${encodeURIComponent(project.title)}'" />
        </div>
        <div class="project-body">
          <h3 class="project-title">${project.title}</h3>
          <p class="project-desc">${project.description}</p>
          <div class="project-tags">${project.tags.map((t) => `<span class="project-tag">${t}</span>`).join("")}</div>
          <div class="project-links">
            ${project.github ? `<a href="${project.github}" target="_blank" rel="noopener">${icons.code} Code</a>` : ""}
            ${project.live ? `<a href="${project.live}" target="_blank" rel="noopener">${icons.external} ${project.live.includes("youtu") ? "Demo Video" : "Live Demo"}</a>` : ""}
          </div>
        </div>
      </article>
    `;
  });
}

// ─── Publications ───
function initPublications() {
  const container = document.getElementById("pub-list");
  if (!publications.length) {
    container.innerHTML = `<p class="empty-state">No publications yet — research in progress.</p>`;
    return;
  }
  publications.forEach((pub, i) => {
    container.innerHTML += `
      <div class="pub-card reveal">
        <span class="pub-number">${String(i + 1).padStart(2, "0")}</span>
        <div>
          <h3 class="pub-title">${pub.title}</h3>
          <p class="pub-venue">${pub.venue}</p>
          ${pub.description ? `<p class="pub-desc">${pub.description}</p>` : ""}
        </div>
        ${pub.link ? `<a href="${pub.link}" class="pub-link" target="_blank" rel="noopener" aria-label="View publication">${icons.external}</a>` : ""}
      </div>
    `;
  });
}

// ─── Certificates ───
function initCertificates() {
  const container = document.getElementById("cert-grid");
  if (!certificates.length) {
    container.innerHTML = `<p class="empty-state">Certificates will be added here.</p>`;
    return;
  }
  certificates.forEach((cert) => {
    const tag = cert.link ? "a" : "div";
    const href = cert.link ? `href="${cert.link}" target="_blank" rel="noopener"` : "";
    container.innerHTML += `
      <${tag} class="cert-card reveal" ${href}>
        <div class="cert-icon">${cert.icon}</div>
        <h3 class="cert-name">${cert.name}</h3>
        <p class="cert-issuer">${cert.issuer}</p>
        <p class="cert-date">${cert.date}</p>
      </${tag}>
    `;
  });
}

// ─── Achivements ───
function initAchievements() {
  const container = document.getElementById("achievements-list");
  if (!PORTFOLIO.achievements) return;
  
  PORTFOLIO.achievements.forEach((ach) => {
    container.innerHTML += `
      <div class="cert-card">
        <div class="cert-icon">${ach.icon}</div>
        <h3 class="cert-name">${ach.title}</h3>
      </div>
    `;
  });
}

// ─── Contact form (AJAX submit via Formspree) ───
function initContactForm() {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const submitBtn = form.querySelector("button[type='submit']");
    const formAction = form.getAttribute("action");

    if (!formAction || formAction.includes("your-form-id")) {
      status.textContent = "Contact form isn't connected yet — email me directly instead.";
      status.classList.add("error");
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending…";
    status.classList.remove("error", "success");
    status.textContent = "";

    try {
      const res = await fetch(formAction, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        status.textContent = "Thanks! Your message has been sent — I'll get back to you soon.";
        status.classList.add("success");
        form.reset();
      } else {
        throw new Error("Submission failed");
      }
    } catch (err) {
      status.textContent = "Something went wrong. Please email me directly instead.";
      status.classList.add("error");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Message";
    }
  });
}

// ─── Scroll reveal ───
function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          // Animate skill bars when skills section is visible
          entry.target.querySelectorAll(".skill-fill").forEach((bar) => {
            bar.style.width = bar.dataset.level + "%";
          });
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -50px 0px" }
  );

  document.querySelectorAll(".reveal, .skills-block").forEach((el) => observer.observe(el));
}

// ─── Navigation ───
function initNav() {
  const header = document.querySelector(".nav-header");
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  const navLinks = document.querySelectorAll(".nav-links a");

  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 50);
  });

  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      links.classList.remove("open");
      toggle.classList.remove("open");
    });
  });

  // Active section highlight
  const sections = document.querySelectorAll("section[id]");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
          });
        }
      });
    },
    { threshold: 0.3, rootMargin: "-80px 0px -50% 0px" }
  );
  sections.forEach((s) => observer.observe(s));
}

// ─── Cursor glow ───
function initCursorGlow() {
  const glow = document.querySelector(".cursor-glow");
  if (window.matchMedia("(pointer: coarse)").matches) {
    glow.style.display = "none";
    return;
  }
  document.addEventListener("mousemove", (e) => {
    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";
  });
}


// ─── Init ───
document.addEventListener("DOMContentLoaded", () => {
  initPersonal();
  initHeroStats();
  initSkills();
  initEducation();
  initTimeline();
  initProjects();
  initPublications();
  initCertificates();
  initAchievements();
  initContactForm();
  initReveal();
  initNav();
  initCursorGlow();
});
