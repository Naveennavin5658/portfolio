/**
 * PORTFOLIO APPLICATION LOGIC
 * Sai Naveen Srikaram | Full-Stack Developer @ Ford Motor Company
 * Mentorship: https://www.revquix.com/u/sai_naveen
 * Direction: Cloud, DevOps, and Site Reliability Engineering roles.
 */

const PORTFOLIO_DATA = {
  hero: {
    name: "Sai Naveen Srikaram",
    role: "Full-Stack Developer @ Ford Motor Company",
    location: "Tanuku, Andhra Pradesh",
    headline: "Founder of Geeky Monks Solutions, building practical digital solutions.",
    subhead: "I founded Geeky Monks Solutions to make useful digital solutions accessible to businesses and individuals. I bring four years of production software experience at Ford, independent technical experimentation, and a focus on solving everyday problems.",
    metrics: [
      { number: "4 Years", label: "Full-Stack at Ford" },
      { number: "Founder", label: "Geeky Monks Solutions" },
      { number: "RevQuix", label: "Verified 1-on-1 Mentor" },
      { number: "Infrastructure", label: "Cloud, DevOps & SRE" }
    ]
  },

  expertise: [
    {
      category: "Backend & Service Architecture",
      icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>',
      description: "I design multi-service backends in Flask and NestJS. I focus on atomic database operations so concurrent requests never run into race conditions.",
      tags: ["Python", "Flask", "NestJS"]
    },
    {
      category: "Caching & Async Queues",
      icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
      description: "I use Redis for caching to keep primary database loads low, and set up Celery background workers and Pub/Sub channels for async job processing.",
      tags: ["Redis", "Celery", "Pub/Sub"]
    },
    {
      category: "Databases & Audit Logs",
      icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',
      description: "I work with MongoDB for application state, time-series data, and audit logs to track system changes cleanly over time.",
      tags: ["MongoDB", "PostgreSQL", "Audit Logs"]
    },
    {
      category: "Cloud, DevOps & SRE",
      icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 16.2A4.5 4.5 0 0 0 18 7.5a6 6 0 0 0-11.7 1.8A3.5 3.5 0 0 0 7 16.2z"/><path d="M8 20h8M10 17v3m4-3v3"/></svg>',
      description: "I'm building on backend engineering experience to deepen my practice in cloud infrastructure, deployment automation, observability, and service reliability.",
      tags: ["Cloud Fundamentals", "CI/CD", "Observability", "SRE"]
    }
  ],

  projects: [
    {
      id: "surgelink",
      title: "SurgeLink",
      subtitle: "Multi-service hospital capacity coordination system",
      resumeLine: "I built a multi-service hospital capacity coordination platform handling concurrent bed reservations with atomic allocation, Redis caching, and async job processing.",
      category: "Flagship Project",
      badge: "Flagship Build",
      comingSoon: false,
      bannerImage: "assets/surgelink_banner.png",
      liveLink: "https://surge-link-swart.vercel.app/login",
      stack: ["Flask", "Celery", "Redis", "MongoDB", "ReactJS", "Docker Compose"],
      metrics: { architecture: "3 Microservices", concurrency: "Atomic Guard", caching: "Redis Layer", deployment: "Live on Vercel" },
      problem: "During surges (flu season, mass casualty events, flooding), hospitals have no shared view of available ICU, oxygen, or general beds. Ambulance dispatchers have to call hospitals one by one. The core technical challenge is ensuring two clinicians at different hospitals can never claim the last available bed at the same time.",
      architectureDiagram: `[ ReactJS Frontend ]
        |
        +---> [ Service A: Capacity API (Flask) ] ---> [ Redis Capacity Cache ]
        |                                                       | (Cache Miss)
        |                                                       v
        |                                            [ MongoDB Capacity Collection ]
        |
        +---> [ Service B: Transfer Coordinator (Flask) ]
                        |
                        | (Atomic findOneAndUpdate Decrement-with-Guard)
                        v
              [ MongoDB Beds Collection ]
                        |
                        v
              [ Redis Celery Broker ]
                        |
                        v
              [ Service C: Notification Worker (Celery) ]
                        |
                        v
              [ Redis Pub/Sub Channel ] ---> [ ReactJS Frontend Notifications ]
[ Orchestrated via Docker Compose ]`,
      solution: `I designed a decoupled 3-service architecture:
• Service A (Capacity API - Flask): Exposes regional capacity state with Redis caching.
• Service B (Transfer Coordinator - Flask): Atomic reservation using MongoDB findOneAndUpdate with decrement-with-guard pattern.
• Service C (Notification Worker - Celery + Redis): Publishes updates over Redis Pub/Sub.
• Healthcare Audit Log: Immutable log entries for every capacity update and transfer decision.`,
      outcomes: [
        "Prevents race conditions using database-level atomic guards under concurrent requests.",
        "Reduces database reads by 85% via Redis capacity caching.",
        "Wired together with Docker Compose across microservices, brokers, and React frontend.",
        "Live App: https://surge-link-swart.vercel.app/login"
      ]
    },
    {
      id: "fleet-event-streamer",
      title: "Static Website for a School",
      subtitle: "A 360 degree snapshot of the school, its history, and its achievements.",
      resumeLine: "Built out of gratitude to my school, a simple monolith application with dynamic lambda triggers.",
      category: "Basic Web Build",
      badge: "Basic Web Build",
      comingSoon: false,
      bannerImage: "assets/image.png",
      liveLink: "https://sfsschooltanuku.com/",
      stack: ["React", "AWS Lambda", "Docker"],
      metrics: {},
      problem: "Yet to be documented.",
      architectureDiagram: "Coming soon",
      solution: "Coming soon",
      outcomes: []
    },
  ],

  interests: [
    {
      name: "Concurrency & Atomic Operations",
      icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>',
      description: "I focus on atomic state updates, decrement-with-guard locks, and handling concurrent requests safely at the database layer."
    },
    {
      name: "Caching & Async Queues",
      icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
      description: "I spend time designing Redis caching structures, Celery task queues, and Pub/Sub pipelines for async background processing."
    },
    {
      name: "Cloud Infrastructure",
      icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
      description: "I'm developing a stronger foundation in cloud architecture, service deployment, containerization, and infrastructure automation."
    },
    {
      name: "DevOps & Site Reliability",
      icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3 4.5 6v5c0 5 3.2 8.3 7.5 10 4.3-1.7 7.5-5 7.5-10V6z"/><path d="m9 12 2 2 4-4"/></svg>',
      description: "I'm exploring CI/CD, observability, incident response, capacity planning, and reliability practices for dependable production services."
    }
  ],

  mentorship: {
    title: "1-on-1 Mentorship on RevQuix",
    revquixUrl: "https://www.revquix.com/u/sai_naveen",
    body: "Having gone from struggling with basic API routes to shipping production microservices at Ford, I actively mentor engineers 1-on-1 on RevQuix. I help developers master atomic concurrency, API design, caching, system design, and taking full feature ownership.",
    tags: ["RevQuix Verified Mentor", "Atomic Concurrency", "API Design", "Cloud, DevOps & SRE"]
  },

  gallery: [
    {
      type: "image",
      image: "assets/photo1_isha.jpg",
      title: "Isha Yoga Center",
      desc: "When you can't meet him directly, try getting a picture with his cutout."
    },
    {
      type: "image",
      image: "assets/photo3_mountain_trek.jpg",
      title: "Velliangiri Trek",
      desc: "A trek every year to Velliangiri to prove my legs can still carry me."
    },
    {
      type: "image",
      image: "assets/photo4_adiyogi_family.jpg",
      title: "Adiyogi at Night",
      desc: "Making my parents trust that I don't end up becoming a brahmachari."
    },
    {
      type: "video",
      video: "assets/naveen6.mp4",
      title: "Generous Gym member",
      desc: "I pay for 3 months, hit the gym for 3 days..."
    },
    {
      type: "image",
      image: "assets/photo5_book_signing.jpg",
      title: "Compulsive acts",
      desc: "I reach out to my idols and buy their books, complete till half and feed the rest for termites."
    }
  ],

  futureProjects: [
    {
      title: "Containerized Service Delivery",
      description: "I'm practicing repeatable backend deployments with container builds, CI/CD workflows, environment configuration, and cloud hosting."
    },
    {
      title: "Observability & Reliability Practice",
      description: "I'm exploring metrics, logs, health checks, alerting, and failure scenarios to learn how to operate services and troubleshoot incidents."
    }
  ],

  contact: {
    email: "naveennavin5659@gmail.com",
    phone: "9381605659",
    github: "https://github.com/Naveennavin5658",
    linkedin: "https://www.linkedin.com/in/sai-naveen5659/",
    revquix: "https://www.revquix.com/u/sai_naveen",
    location: "Tanuku, Andhra Pradesh, India"
  }
};

/* ===================== INIT ===================== */
document.addEventListener('DOMContentLoaded', function () {
  initTheme();
  renderHero();
  renderTechGrid();
  renderProjectsGrid();
  renderInterests();
  renderMentorship();
  renderGallery();
  initRouting();
  initPortfolioVisitCount();
});

/* ===================== THEME ===================== */
function initTheme() {
  var themeToggle = document.getElementById('themeToggle');
  var stored = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', stored);
  updateThemeIcon(stored);
  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var cur = document.documentElement.getAttribute('data-theme');
      var next = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      updateThemeIcon(next);
    });
  }
}

function updateThemeIcon(theme) {
  var btn = document.getElementById('themeToggle');
  if (!btn) return;
  btn.innerHTML = theme === 'dark'
    ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>'
    : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
}

function initPortfolioVisitCount() {
  var register = document.getElementById('visitorRegister');
  var count = document.getElementById('portfolioVisitCount');
  if (!register || !count) return;

  fetch('/api/portfolio-visits')
    .then(function (response) {
      if (!response.ok) throw new Error('Visit count request failed');
      return response.json();
    })
    .then(function (result) {
      if (!result || !Number.isFinite(result.pageViews)) return;
      count.textContent = new Intl.NumberFormat().format(result.pageViews);
      register.hidden = false;
    })
    .catch(function (error) {
      console.warn('Portfolio visit count unavailable.', error);
    });
}

/* ===================== HERO ===================== */
function renderHero() {
  var h = PORTFOLIO_DATA.hero;
  var headlineEl = document.getElementById('heroHeadline');
  var subheadEl = document.getElementById('heroSubhead');
  var statsEl = document.getElementById('heroStats');
  if (headlineEl) headlineEl.textContent = h.headline;
  if (subheadEl) subheadEl.textContent = h.subhead;
  if (statsEl) {
    statsEl.innerHTML = h.metrics.map(function (m) {
      return '<div class="stat-item"><span class="stat-number">' + m.number + '</span><span class="stat-label">' + m.label + '</span></div>';
    }).join('');
  }
}

/* ===================== TECH GRID ===================== */
function renderTechGrid() {
  var container = document.getElementById('techGridContainer');
  if (!container) return;
  container.innerHTML = PORTFOLIO_DATA.expertise.map(function (item) {
    return '<div class="tech-card">'
      + '<div class="tech-card-header"><div class="tech-icon">' + item.icon + '</div><h3 class="tech-title">' + item.category + '</h3></div>'
      + '<p class="project-desc">' + item.description + '</p>'
      + '<div class="tech-tags">' + item.tags.map(function (t) { return '<span class="badge badge-stone">' + t + '</span>'; }).join('') + '</div>'
      + '</div>';
  }).join('');
}

/* ===================== PROJECTS GRID ===================== */
function renderProjectsGrid() {
  var container = document.getElementById('projectsGridContainer');
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.projects.map(function (proj) {
    var bannerHtml;
    if (proj.bannerImage) {
      bannerHtml = '<div class="project-banner" style="padding:0;overflow:hidden;">'
        + '<img src="' + proj.bannerImage + '" alt="' + proj.title + '" style="width:100%;height:100%;object-fit:cover;">'
        + '</div>';
    } else if (proj.comingSoon) {
      bannerHtml = '<div class="project-banner"><div class="banner-diagram-mock" style="border-style:dashed;opacity:0.5;"><code style="font-size:0.9rem;">\uD83D\uDEA7 Coming Soon</code></div></div>';
    } else {
      bannerHtml = '<div class="project-banner"><div class="banner-diagram-mock"><code>[ ' + proj.stack.slice(0, 3).join(' \u2022 ') + ' ]</code></div></div>';
    }

    var liveTag = proj.liveLink
      ? '<a href="' + proj.liveLink + '" target="_blank" onclick="event.stopPropagation()" class="badge badge-emerald" style="text-decoration:none;">Live App \u2197</a>'
      : '';

    var titleStyle = proj.comingSoon ? ' style="opacity:0.6"' : '';
    var subtitleStyle = proj.comingSoon ? ' style="font-weight:600;color:var(--text-primary);margin-bottom:0.4rem;font-size:0.88rem;opacity:0.5;"' : ' style="font-weight:600;color:var(--text-primary);margin-bottom:0.4rem;font-size:0.88rem;"';
    var descStyle = proj.comingSoon ? ' style="color:var(--text-tertiary);font-style:italic;"' : '';
    var descText = proj.comingSoon ? 'Full case study write-up coming soon \u2014 built at Ford.' : proj.resumeLine;

    return '<div class="project-card" onclick="openCaseStudy(\'' + proj.id + '\')">'
      + bannerHtml
      + '<div class="project-content">'
      + '<div style="margin-bottom:0.5rem;display:flex;justify-content:space-between;align-items:center;">'
      + '<span class="badge badge-terracotta">' + proj.badge + '</span>' + liveTag
      + '</div>'
      + '<h3 class="project-title"' + titleStyle + '>' + proj.title + '</h3>'
      + '<p class="project-desc"' + subtitleStyle + '>' + proj.subtitle + '</p>'
      + '<p class="project-desc"' + descStyle + '>' + descText + '</p>'
      + '<div class="project-footer">'
      + '<div class="tech-tags" style="margin:0;">' + proj.stack.slice(0, 3).map(function (s) { return '<span class="badge badge-stone">' + s + '</span>'; }).join('') + '</div>'
      + '<span class="case-study-link">Case Study <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></span>'
      + '</div>'
      + '</div>'
      + '</div>';
  }).join('');
}

/* ===================== INTERESTS ===================== */
function renderInterests() {
  var container = document.getElementById('hobbiesContainer');
  if (!container) return;
  container.innerHTML = PORTFOLIO_DATA.interests.map(function (h) {
    return '<div class="tech-card">'
      + '<div class="tech-card-header"><div class="tech-icon">' + h.icon + '</div><h3 class="tech-title">' + h.name + '</h3></div>'
      + '<p class="project-desc">' + h.description + '</p>'
      + '</div>';
  }).join('');
}

/* ===================== MENTORSHIP ===================== */
function renderMentorship() {
  var m = PORTFOLIO_DATA.mentorship;
  var titleEl = document.getElementById('mentorshipTitle');
  var bodyEl = document.getElementById('mentorshipBody');
  var tagsEl = document.getElementById('mentorshipTags');
  var futureEl = document.getElementById('futureProjectsContainer');

  if (titleEl) titleEl.textContent = m.title;
  if (bodyEl) bodyEl.textContent = m.body;
  if (tagsEl) {
    tagsEl.innerHTML = m.tags.map(function (t) { return '<span class="badge badge-stone">' + t + '</span>'; }).join(' ');
  }
  if (futureEl) {
    futureEl.innerHTML = PORTFOLIO_DATA.futureProjects.map(function (fp) {
      return '<div class="story-quote" style="margin-bottom:1.25rem;font-style:normal;">'
        + '<strong style="color:var(--text-primary);display:block;margin-bottom:0.25rem;">' + fp.title + '</strong>'
        + '<span style="color:var(--text-secondary);font-size:0.9rem;">' + fp.description + '</span>'
        + '</div>';
    }).join('');
  }
}

/* ===================== GALLERY ===================== */
function renderGallery() {
  var container = document.getElementById('galleryGridContainer');
  if (!container) return;

  container.style.display = 'flex';
  container.style.flexDirection = 'row';
  container.style.overflowX = 'auto';
  container.style.gap = '1.25rem';
  container.style.paddingBottom = '1rem';
  container.style.scrollSnapType = 'x mandatory';
  container.style.WebkitOverflowScrolling = 'touch';

  container.innerHTML = PORTFOLIO_DATA.gallery.map(function (item) {
    var mediaHtml = item.type === 'video'
      ? '<video autoplay muted loop playsinline style="width:100%;height:100%;object-fit:cover;background:#000;"><source src="' + item.video + '" type="video/mp4"></video>'
      : '<img src="' + item.image + '" alt="' + item.title + '" class="gallery-img">';

    return '<div class="gallery-scroll-card" style="scroll-snap-align:start;flex:0 0 280px;width:280px;">'
      + '<div class="gallery-media-frame">' + mediaHtml + '</div>'
      + '<div class="project-content" style="padding:1rem 1rem 1.25rem;">'
      + '<h4 style="font-size:1rem;margin-bottom:0.3rem;">' + item.title + '</h4>'
      + '<p class="project-desc" style="margin-bottom:0;font-size:0.83rem;color:var(--text-primary);font-weight:500;line-height:1.45;">' + item.desc + '</p>'
      + '</div></div>';
  }).join('');

  // Scroll hint: nudge right then snap back
  setTimeout(function () {
    container.scrollTo({ left: 80, behavior: 'smooth' });
    setTimeout(function () {
      container.scrollTo({ left: 0, behavior: 'smooth' });
    }, 650);
  }, 900);
}

/* ===================== ROUTING ===================== */
function initRouting() {
  window.addEventListener('hashchange', checkRoute);
  checkRoute();
}

function checkRoute() {
  var hash = window.location.hash;
  if (hash.startsWith('#/projects/')) {
    openCaseStudy(hash.replace('#/projects/', ''), false);
  } else {
    closeCaseStudy(false);
  }
}

/* ===================== CASE STUDY DRAWER ===================== */
function openCaseStudy(projectId, updateHash) {
  if (updateHash === undefined) updateHash = true;
  var proj = PORTFOLIO_DATA.projects.find(function (p) { return p.id === projectId; });
  if (!proj) return;

  if (updateHash) window.location.hash = '#/projects/' + projectId;

  var drawerContent = document.getElementById('caseStudyDrawerContent');
  var overlay = document.getElementById('modalOverlay');

  if (drawerContent) {
    if (proj.comingSoon) {
      // Coming Soon drawer
      drawerContent.innerHTML =
        '<div class="case-study-header">'
        + '<div style="display:flex;align-items:center;gap:0.75rem;flex-wrap:wrap;margin-bottom:0.5rem;">'
        + '<span class="badge badge-stone">' + proj.category + '</span>'
        + '<span class="badge badge-terracotta">Coming Soon</span>'
        + '</div>'
        + '<h1 class="case-study-title">' + proj.title + '</h1>'
        + '<p class="section-desc" style="margin-top:0.5rem;font-weight:600;color:var(--text-primary);">' + proj.subtitle + '</p>'
        + '</div>'
        + '<div style="text-align:center;padding:4rem 2rem;border:2px dashed var(--border-strong);border-radius:var(--radius-lg);margin-top:1.5rem;">'
        + '<div style="font-size:3rem;margin-bottom:1rem;">\uD83D\uDEA7</div>'
        + '<h3 style="font-size:1.6rem;margin-bottom:0.75rem;">Write-up in progress</h3>'
        + '<p style="color:var(--text-secondary);max-width:480px;margin:0 auto 1.5rem;font-size:0.95rem;">This was built at Ford. I\'m currently documenting the architecture, design decisions, and outcomes \u2014 it\'ll be up here soon.</p>'
        + '<div class="tech-tags" style="justify-content:center;">'
        + proj.stack.map(function (s) { return '<span class="badge badge-stone">' + s + '</span>'; }).join('')
        + '</div></div>';
    } else {
      // Full case study drawer
      var metricsHtml = Object.entries(proj.metrics).map(function (entry) {
        return '<div class="hero-stats-card" style="padding:1.25rem;">'
          + '<span class="stat-number" style="font-size:1.4rem;">' + entry[1] + '</span>'
          + '<span class="stat-label" style="text-transform:capitalize;">' + entry[0].replace(/([A-Z])/g, ' $1') + '</span>'
          + '</div>';
      }).join('');

      var liveBadge = proj.liveLink
        ? '<a href="' + proj.liveLink + '" target="_blank" class="badge badge-emerald" style="text-decoration:none;">View Live App \u2197</a>'
        : '';

      drawerContent.innerHTML =
        '<div class="case-study-header">'
        + '<div style="display:flex;align-items:center;gap:0.75rem;flex-wrap:wrap;margin-bottom:0.5rem;">'
        + '<span class="badge badge-terracotta">' + proj.category + '</span>' + liveBadge
        + '</div>'
        + '<h1 class="case-study-title">' + proj.title + '</h1>'
        + '<p class="section-desc" style="margin-top:0.5rem;font-weight:600;color:var(--text-primary);">' + proj.subtitle + '</p>'
        + '<p class="section-desc" style="margin-top:0.5rem;font-style:italic;">"' + proj.resumeLine + '"</p>'
        + '<div class="hero-meta" style="margin-top:1.25rem;">'
        + proj.stack.map(function (s) { return '<span class="badge badge-stone">' + s + '</span>'; }).join('')
        + '</div></div>'
        + '<div class="stats-grid" style="margin-bottom:2rem;">' + metricsHtml + '</div>'
        + '<div class="case-study-section"><h3 class="case-study-h3">Problem Statement</h3>'
        + '<p class="project-desc" style="white-space:pre-line;">' + proj.problem + '</p></div>'
        + '<div class="case-study-section"><h3 class="case-study-h3">System Architecture</h3>'
        + '<div class="diagram-container"><pre><code>' + proj.architectureDiagram + '</code></pre></div></div>'
        + '<div class="case-study-section"><h3 class="case-study-h3">Implementation Details</h3>'
        + '<p class="project-desc" style="white-space:pre-line;">' + proj.solution + '</p></div>'
        + '<div class="case-study-section"><h3 class="case-study-h3">Key Highlights</h3>'
        + '<ul style="padding-left:1.25rem;color:var(--text-secondary);line-height:1.8;">'
        + proj.outcomes.map(function (out) { return '<li>' + out + '</li>'; }).join('')
        + '</ul></div>';
    }
  }

  if (overlay) overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCaseStudy(updateHash) {
  if (updateHash === undefined) updateHash = true;
  var overlay = document.getElementById('modalOverlay');
  if (overlay) overlay.classList.remove('active');
  document.body.style.overflow = '';
  if (updateHash && window.location.hash.startsWith('#/projects/')) {
    window.location.hash = '';
  }
}
