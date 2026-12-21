/** Geeky Monk portfolio content and interactions. */

const PORTFOLIO_DATA = {
  hero: {
    metrics: [
      { number: "4.5 Years", label: "Software engineering" },
      { number: "2,000+", label: "Internal users supported" },
      { number: "30%", label: "API timeout reduction · contributed" }
    ]
  },

  engineeringCases: [
    {
      id: "enterprise-platforms",
      category: "Backend",
      title: "Engineering Enterprise Platforms at Scale",
      preview: "Backend capabilities, reporting and integrations for business-critical EV charging workflows.",
      highlight: "Platform supporting 2,000+ internal users",
      context: "Contributed to the engineering and evolution of enterprise software platforms in the electric vehicle charging ecosystem, supporting more than 2,000 internal users.",
      challenge: "Keep operational workflows, reporting, analytics and integrations useful and reliable as enterprise platform needs evolve.",
      contribution: [
        "Worked across problem discovery, technical design, implementation, QA validation and production delivery.",
        "Built and enhanced backend capabilities for operational workflows.",
        "Improved reporting, analytics and business visibility.",
        "Participated in technical design and engineering decisions."
      ],
      technicalAreas: ["Backend engineering", "Enterprise software", "APIs and integrations", "Reporting and analytics"],
      engineeringFocus: "Keep operational workflow and reporting needs connected through the backend work.",
      deliveryEvidence: "Work covered problem discovery, technical design, implementation, QA validation and production delivery.",
      impact: [
        "Contributed to a platform serving 2,000+ internal users.",
        "Supported the evolution of business-critical enterprise workflows."
      ]
    },
    {
      id: "cloud-modernisation",
      category: "Cloud",
      title: "Modernising Enterprise Infrastructure Without Disruption",
      preview: "Cloud migration and security improvements with application continuity in view.",
      highlight: "Zero downtime · no data loss",
      context: "Contributed to enterprise cloud migration and infrastructure modernisation while maintaining application continuity.",
      challenge: "Modernise infrastructure and improve service, identity and API security while keeping enterprise applications reliable.",
      contribution: [
        "Participated in cloud migration and infrastructure modernisation.",
        "Contributed to enterprise authentication and access-management improvements.",
        "Worked on API security improvements and conformance remediation.",
        "Supported application observability and monitoring improvements."
      ],
      technicalAreas: ["Cloud migration", "Authentication and access management", "API security", "Observability"],
      engineeringFocus: "Keep application continuity central while contributing to migration, identity, API security and observability work.",
      deliveryEvidence: "Contributed to a migration completed with zero downtime and no data loss; worked on API security conformance across 50+ APIs.",
      impact: [
        "Contributed to a migration completed with zero downtime and no data loss.",
        "Contributed to API security improvements across 50+ APIs."
      ]
    },
    {
      id: "charging-diagnostics",
      category: "Reliability",
      title: "Making EV Charging Operations More Observable",
      preview: "Diagnostic capabilities that help operations teams investigate charger health and faults.",
      highlight: "30% fewer API timeouts · 99%+ uptime services",
      context: "Worked on capabilities that help operational teams investigate charging infrastructure issues, identify charger faults and improve troubleshooting.",
      challenge: "Make charger health, slow charging, offline states and aging faults easier to investigate during production support.",
      contribution: [
        "Built and enhanced charger diagnostic capabilities.",
        "Contributed to fault detection and fault-aging workflows.",
        "Worked on performance improvements and production issue resolution.",
        "Took ownership of production deployments and health for four services."
      ],
      technicalAreas: ["Backend services", "Diagnostics and fault workflows", "Performance engineering", "Production operations"],
      engineeringFocus: "Make charger health and faults easier for operational teams to investigate.",
      deliveryEvidence: "Owned production deployments and health for four services. The timeout and uptime figures describe service-level outcomes.",
      impact: [
        "Contributed to a 30% reduction in API timeouts.",
        "Supported services maintaining 99%+ uptime."
      ]
    },
    {
      id: "data-analytics",
      category: "Data",
      title: "Turning Operational Data Into Business Insights",
      preview: "Automated reporting, resilient data exchange and more responsive analytics refreshes.",
      highlight: "Analytics refresh: ~24 hours → ~1 hour",
      context: "Contributed to automated reporting, data processing and enterprise system integrations.",
      challenge: "Keep operational data synchronised and reporting useful while improving processing reliability and analytics refresh performance.",
      contribution: [
        "Developed and enhanced automated data-processing and reporting workflows.",
        "Improved integrations with external enterprise systems.",
        "Contributed to resilient data exchange with retry and fallback handling.",
        "Optimised analytics and background processing workflows."
      ],
      technicalAreas: ["Data processing", "Enterprise integrations", "Automated reporting", "Background workflows"],
      engineeringFocus: "Use retry and fallback handling for resilient data exchange while improving analytics refresh performance.",
      deliveryEvidence: "The analytics refresh time moved from approximately 24 hours to approximately 1 hour.",
      impact: ["Contributed to reducing analytics refresh time from approximately 24 hours to approximately 1 hour."]
    },
    {
      id: "applied-ai",
      category: "AI · Exploring",
      title: "Exploring AI Beyond the Chat Interface",
      preview: "LLMs and tool-integrated workflows for more context-aware enterprise support.",
      highlight: "Exploratory work · no claimed outcome metrics",
      context: "Explored how LLMs and tool-integrated AI applications could simplify enterprise support and operational workflows.",
      challenge: "Help people access operational information and support workflows through AI assistants connected to useful enterprise capabilities.",
      contribution: [
        "Gained hands-on exposure to LLM-based applications.",
        "Worked with retrieval-augmented generation concepts.",
        "Explored MCP and tool-integrated workflows.",
        "Contributed to AI-assisted support application initiatives."
      ],
      technicalAreas: ["Large language models", "Retrieval-augmented generation", "Model Context Protocol", "Tool-integrated applications"],
      engineeringFocus: "Explore retrieval and tool-integrated workflows that connect LLMs with enterprise support needs.",
      deliveryEvidence: "Exploratory work; no adoption, performance or business outcome metrics are claimed.",
      impact: ["Exploratory work towards more intelligent and context-aware enterprise support experiences."]
    }
  ],

  toolCategories: [
    {
      name: "Backend & Application Engineering",
      status: "Professional foundation",
      skills: ["Python", "FastAPI", "Flask", "REST APIs", "MongoDB", "SQL", "Backend Development", "API Design", "System Integration"]
    },
    {
      name: "Enterprise & Production Engineering",
      status: "Practical production experience",
      skills: ["Enterprise Software", "Application Performance", "Production Troubleshooting", "Application Security", "Authentication & Authorisation", "Automated Testing", "Redis", "Celery"]
    },
    {
      name: "Cloud & Infrastructure",
      status: "Practical exposure · depth varies by tool",
      skills: [{ name: "Google Cloud Platform", status: "Upskilling" }, "Docker", { name: "OpenShift", status: "Learning" }, "Amazon S3", "CI/CD", "Dynatrace", "Datadog", "Cloud Infrastructure"]
    },
    {
      name: "Applied AI & Intelligent Automation",
      status: "Emerging capabilities · actively exploring",
      skills: ["Large Language Models", "Generative AI", "Retrieval-Augmented Generation", "Model Context Protocol", "AI Agents", "Intelligent Automation"]
    }
  ],

  projects: [
    {
      id: "surgelink",
      title: "SurgeLink",
      subtitle: "Hospital capacity coordination prototype",
      resumeLine: "Designed and built a Docker Compose multi-service prototype for hospital capacity coordination, with guarded concurrent reservations, Redis caching, and asynchronous notifications.",
      category: "Independent Prototype · Distributed Systems",
      badge: "Independent Prototype",
      bannerImage: "assets/surgelink_banner.png",
      liveLink: "https://surge-link-swart.vercel.app/login",
      sourceLink: "https://github.com/Naveennavin5658/SurgeLink",
      stack: ["Flask", "Celery", "Redis", "MongoDB", "ReactJS", "Docker Compose"],
      metrics: { architecture: "3 Services", concurrency: "Atomic Guard", caching: "Redis Layer", status: "Prototype on Vercel" },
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
      designDecisions: [
        "Use a guarded atomic MongoDB update for the last-bed reservation path, so concurrent requests cannot decrement available capacity below zero.",
        "Set the Redis capacity cache to a 10-second TTL to align with the dashboard polling interval and avoid repeating the same reads.",
        "Use Server-Sent Events for one-way transfer updates, with Redis Pub/Sub bridging service events to the frontend."
      ],
      outcomes: [
        "Prevents race conditions using database-level atomic guards under concurrent requests.",
        "Reduces database reads by 85% via Redis capacity caching.",
        "Wired together with Docker Compose across the services, broker, and React frontend.",
        "Prototype uses sample data and does not report live hospital availability."
      ]
    },
    {
      id: "sfs-school-site",
      title: "SFS School Website",
      subtitle: "A school website bringing information, galleries, results, and alumni updates together.",
      resumeLine: "Built a React website for my school, using AWS Lambda for dynamic triggers and Docker in the application workflow.",
      category: "Community Build · Education",
      badge: "Community Project",
      bannerImage: "assets/image.png",
      liveLink: "https://sfsschooltanuku.com/",
      sourceLink: "https://github.com/Naveennavin5658/SFS-Tanuku-Website",
      stack: ["React", "AWS Lambda", "Docker"],
      metrics: { frontend: "React", compute: "AWS Lambda", containers: "Docker" },
      problem: "School information, achievements, galleries, results, and alumni updates needed a clear digital home for students, families, alumni, and the wider community.",
      architectureDiagram: `[ School community ]
          |
          v
        [ React website ]
          |
          v
     [ AWS Lambda dynamic triggers ]

    Docker is used in the application workflow.`,
      solution: "I built a React-based school website that brings key school information and updates into one place. AWS Lambda provides dynamic triggers, and Docker is part of the application workflow. The site is live; this case study focuses on the application and cloud components documented here.",
      outcomes: [
        "Created a public digital presence for school information, galleries, results, and alumni updates.",
        "Used AWS Lambda for dynamic triggers.",
        "Live site: https://sfsschooltanuku.com/"
      ]
    },
    {
      id: "arconeers",
      title: "Arconeers",
      subtitle: "Integrated architecture, engineering, and construction services",
      resumeLine: "A Geeky Monks Solutions collaboration presenting Arconeers as one place to explore AEC services, sectors, and project consultations.",
      category: "Geeky Monks Collaboration · AEC",
      badge: "Collaborated Project",
      bannerImage: "https://arconeers.com/airo-assets/images/pages/home/service-architecture",
      liveLink: "https://arconeers.com/",
      stack: ["Architecture", "Engineering", "BIM", "Construction"],
      metrics: { services: "9 Disciplines", sectors: "6 Sectors", booking: "4-Step Appointment" },
      problem: "Architecture and construction clients can need to coordinate design, engineering, BIM, project management, and site delivery across multiple providers. Arconeers presents these disciplines together and guides prospective clients from service selection toward an appointment.",
      architectureTitle: "Client Service Journey",
      architectureDiagram: `[ Explore Arconeers services ]
                 |
                 v
       [ Choose a service area ]
                 |
                 v
        [ Select appointment ]
                 |
                 v
       [ Date, time & details ]
                 |
                 v
       [ Request confirmation ]

Nine service areas · Six building sectors`,
      solution: "In collaboration with Geeky Monks Solutions, Arconeers brings its public AEC offering into one digital experience. The site presents architectural design, structural engineering, construction management, BIM, project management, Cadastral AI, work order management, interiors, and renovations. Its appointment flow guides visitors through service selection, scheduling, and contact details.",
      outcomes: [
        "Presents nine AEC service areas in one place.",
        "Describes work across residential, commercial, industrial, hospitality, institutional, and infrastructure sectors.",
        "Provides a multi-step appointment flow for consultation requests.",
        "Live site: https://arconeers.com/"
      ]
    }
  ],

  gallery: [
    { type: "image", image: "assets/photo1_isha.jpg", title: "Isha Yoga Center", desc: "When you can't meet him directly, try getting a picture with his cutout." },
    { type: "image", image: "assets/photo3_mountain_trek.jpg", title: "Velliangiri Trek", desc: "A trek every year to Velliangiri to prove my legs can still carry me." },
    { type: "image", image: "assets/photo4_adiyogi_family.jpg", title: "Adiyogi at Night", desc: "Making my parents trust that I don't end up becoming a brahmachari." },
    { type: "video", video: "assets/naveen6.mp4", title: "Generous Gym member", desc: "I pay for 3 months, hit the gym for 3 days..." },
    { type: "image", image: "assets/photo5_book_signing.jpg", title: "Compulsive acts", desc: "I reach out to my idols and buy their books, complete till half and feed the rest for termites." }
  ],

  futureProjects: [
    { title: "Terraform AWS Environment", description: "Planned lab: provision a small AWS environment with Terraform, publish its architecture, and include clear setup and teardown instructions." },
    { title: "Kubernetes Deployment Lab", description: "Learning lab: deploy a Dockerized service to Kubernetes and document Deployments, Services, probes, configuration, and resource limits." }
  ]
};

const TOOL_LOGOS = {
  Python: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
  FastAPI: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg",
  Flask: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flask/flask-original.svg",
  MongoDB: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg",
  Redis: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg",
  Celery: "https://cdn.simpleicons.org/celery",
  "Google Cloud Platform": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/googlecloud/googlecloud-original.svg",
  Docker: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg",
  OpenShift: "https://cdn.simpleicons.org/redhatopenshift",
  "Amazon S3": "https://cdn.simpleicons.org/amazons3",
  Dynatrace: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dynatrace/dynatrace-original.svg",
  Datadog: "https://cdn.simpleicons.org/datadog"
};

const TOOL_LOGO_MARKS = {
  Python: "Py", FastAPI: "API", Flask: "Fl", MongoDB: "DB", Redis: "Re", Celery: "Ce",
  "Google Cloud Platform": "GCP", Docker: "Dk", OpenShift: "OS", "Amazon S3": "S3", Dynatrace: "Dt", Datadog: "DD"
};
const TOOL_CONCEPT_MARKS = { "REST APIs": "API", SQL: "SQL", "API Design": "API", "System Integration": "INT" };

let lastModalTrigger = null;

document.addEventListener("DOMContentLoaded", function () {
  initTheme();
  initNavigation();
  renderHero();
  renderEngineeringCases();
  renderToolGroups();
  renderProjects();
  renderLearningQueue();
  renderGallery();
  initCaseStudyDrawer();
  initRouting();
  initPortfolioVisitCount();
});

function initTheme() {
  const button = document.getElementById("themeToggle");
  const storedTheme = localStorage.getItem("theme") || "dark";
  document.documentElement.setAttribute("data-theme", storedTheme);
  updateThemeIcon(storedTheme);

  button.addEventListener("click", function () {
    const nextTheme = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("theme", nextTheme);
    updateThemeIcon(nextTheme);
  });
}

function updateThemeIcon(theme) {
  const button = document.getElementById("themeToggle");
  button.innerHTML = theme === "dark"
    ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/></svg>'
    : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  const themeColor = document.querySelector('meta[name="theme-color"]');
  if (themeColor) themeColor.setAttribute("content", theme === "dark" ? "#121110" : "#FAF8F5");
}

function initNavigation() {
  const button = document.getElementById("navToggle");
  const nav = document.getElementById("primaryNav");
  const links = nav.querySelectorAll("a");

  button.addEventListener("click", function () {
    const expanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("is-open", !expanded);
  });

  links.forEach(function (link) {
    link.addEventListener("click", function () {
      button.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
      nav.querySelectorAll("details[open]").forEach(function (details) { details.open = false; });
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      button.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
      nav.querySelectorAll("details[open]").forEach(function (details) { details.open = false; });
    }
  });
}

function renderHero() {
  document.getElementById("heroStats").innerHTML = PORTFOLIO_DATA.hero.metrics.map(function (metric) {
    return '<div class="stat-item"><span class="stat-number">' + metric.number + '</span><span class="stat-label">' + metric.label + '</span></div>';
  }).join("");
}

function renderEngineeringCases() {
  const list = document.getElementById("engineeringCases");
  list.innerHTML = PORTFOLIO_DATA.engineeringCases.map(function (item, index) {
    return '<button class="case-study-preview" type="button" data-case-id="' + item.id + '" data-case-type="engineering" aria-label="Read case study: ' + item.title + '">'
      + '<span class="case-index">0' + (index + 1) + '</span>'
      + '<span class="case-preview-main"><span class="case-category">' + item.category + '</span><span class="case-preview-title">' + item.title + '</span><span class="case-preview-copy">' + item.preview + '</span></span>'
      + '<span class="case-impact"><span>Impact</span><strong>' + item.highlight + '</strong></span>'
      + '<span class="case-open-mark" aria-hidden="true">↗</span>'
      + '</button>';
  }).join("");

  list.querySelectorAll(".case-study-preview").forEach(function (button) {
    button.addEventListener("click", function () {
      openCaseStudy(button.dataset.caseId, "engineering");
    });
  });
}

function renderToolGroups() {
  const container = document.getElementById("toolGroups");
  container.innerHTML = PORTFOLIO_DATA.toolCategories.map(function (group, index) {
    const skills = group.skills.map(function (skill) {
      const name = typeof skill === "string" ? skill : skill.name;
      const logoUrl = TOOL_LOGOS[name];
      const visual = logoUrl
        ? '<span class="tool-tag-logo"><img class="tool-logo" src="' + logoUrl + '" alt="" loading="lazy"><span class="tool-logo-fallback" aria-hidden="true" hidden>' + TOOL_LOGO_MARKS[name] + '</span></span>'
        : TOOL_CONCEPT_MARKS[name] ? '<span class="tool-tag-mark" aria-hidden="true">' + TOOL_CONCEPT_MARKS[name] + '</span>' : "";
      const status = typeof skill === "string" ? "" : '<small>' + skill.status + '</small>';
      return '<li' + (visual ? ' class="has-visual"' : "") + '>' + visual + '<span class="tool-name">' + name + '</span>' + status + '</li>';
    }).join("");
    return '<article class="tool-group"><div class="tool-group-heading"><span class="tool-group-index">0' + (index + 1) + '</span><div><h3>' + group.name + '</h3><p>' + group.status + '</p></div></div><ul class="tool-tags" aria-label="' + group.name + '">' + skills + '</ul></article>';
  }).join("");

  container.addEventListener("error", function (event) {
    const image = event.target;
    if (image.matches(".tool-logo")) {
      image.hidden = true;
      image.nextElementSibling.hidden = false;
    }
  }, true);
}

function renderLearningQueue() {
  document.getElementById("futureProjectsContainer").innerHTML = PORTFOLIO_DATA.futureProjects.map(function (project) {
    return '<article class="learning-queue-item"><h4>' + project.title + '</h4><p>' + project.description + '</p></article>';
  }).join("");
}

function renderProjects() {
  const container = document.getElementById("projectsGridContainer");
  container.innerHTML = PORTFOLIO_DATA.projects.map(function (project) {
    const banner = project.bannerImage
      ? '<div class="project-banner"><img src="' + project.bannerImage + '" alt="" loading="lazy"></div>'
      : '<div class="project-banner"><div class="banner-diagram-mock"><code>[ ' + project.stack.slice(0, 3).join(" · ") + ' ]</code></div></div>';
    const liveLink = project.liveLink
      ? '<a href="' + project.liveLink + '" target="_blank" rel="noopener noreferrer" class="badge badge-emerald">Live project ↗</a>'
      : "";
    const sourceLink = project.sourceLink
      ? '<a href="' + project.sourceLink + '" target="_blank" rel="noopener noreferrer" class="badge badge-stone">Source ↗</a>'
      : "";

    return '<article class="project-card">' + banner
      + '<div class="project-content"><div class="project-card-meta"><span class="badge badge-terracotta">' + project.badge + '</span><span class="project-card-links">' + liveLink + sourceLink + '</span></div>'
      + '<h3 class="project-title">' + project.title + '</h3><p class="project-subtitle">' + project.subtitle + '</p>'
      + '<p class="project-desc">' + project.resumeLine + '</p>'
      + '<div class="project-footer"><div class="tech-tags">' + project.stack.slice(0, 3).map(function (skill) { return '<span class="badge badge-stone">' + skill + '</span>'; }).join("") + '</div>'
      + '<button class="case-study-link project-open" type="button" data-case-id="' + project.id + '" data-case-type="project" aria-label="Read project details: ' + project.title + '">Details <span aria-hidden="true">↗</span></button></div>'
      + '</div></article>';
  }).join("");

  container.querySelectorAll(".project-open").forEach(function (button) {
    button.addEventListener("click", function () {
      openCaseStudy(button.dataset.caseId, "project");
    });
  });
}

function renderGallery() {
  const container = document.getElementById("galleryGridContainer");
  container.innerHTML = PORTFOLIO_DATA.gallery.map(function (item) {
    const media = item.type === "video"
      ? '<video controls playsinline preload="metadata" aria-label="' + item.title + '"><source src="' + item.video + '" type="video/mp4"></video>'
      : '<img src="' + item.image + '" alt="' + item.title + '" class="gallery-img">';

    return '<article class="gallery-scroll-card"><div class="gallery-media-frame">' + media + '</div>'
      + '<div class="gallery-caption"><h3>' + item.title + '</h3><p>' + item.desc + '</p></div></article>';
  }).join("");
}

function initCaseStudyDrawer() {
  const overlay = document.getElementById("modalOverlay");
  document.getElementById("drawerClose").addEventListener("click", function () { closeCaseStudy(); });
  overlay.addEventListener("click", function (event) {
    if (event.target === overlay) closeCaseStudy();
  });
  document.addEventListener("keydown", function (event) {
    if (!overlay.classList.contains("active")) return;
    if (event.key === "Escape") {
      closeCaseStudy();
      return;
    }
    if (event.key === "Tab") trapDrawerFocus(event, overlay.querySelector(".modal-drawer"));
  });
}

function trapDrawerFocus(event, drawer) {
  const focusable = Array.from(drawer.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'));
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function initRouting() {
  window.addEventListener("hashchange", checkRoute);
  window.addEventListener("popstate", checkRoute);
  checkRoute();
}

function checkRoute() {
  const match = window.location.hash.match(/^#\/(engineering|projects)\/([^/]+)$/);
  if (!match) {
    closeCaseStudy(false);
    return;
  }
  openCaseStudy(decodeURIComponent(match[2]), match[1] === "engineering" ? "engineering" : "project", false);
}

function openCaseStudy(id, type, updateHash) {
  const item = type === "engineering"
    ? PORTFOLIO_DATA.engineeringCases.find(function (entry) { return entry.id === id; })
    : PORTFOLIO_DATA.projects.find(function (entry) { return entry.id === id; });
  if (!item) return;

  if (updateHash !== false) {
    const nextHash = '#/' + (type === "engineering" ? "engineering" : "projects") + '/' + encodeURIComponent(id);
    if (window.location.hash !== nextHash) window.history.pushState(null, "", nextHash);
  }
  lastModalTrigger = document.activeElement;
  const drawer = document.querySelector(".modal-drawer");
  document.getElementById("caseStudyDrawerContent").innerHTML = type === "engineering"
    ? renderEngineeringDetail(item)
    : renderProjectDetail(item);

  const overlay = document.getElementById("modalOverlay");
  overlay.inert = false;
  overlay.classList.add("active");
  overlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.getElementById("drawerClose").focus();
  drawer.scrollTop = 0;
}

function renderEngineeringDetail(item) {
  return '<header class="case-study-header"><span class="badge badge-terracotta">' + item.category + ' · Anonymised case study</span>'
    + '<h2 class="case-study-title" id="caseStudyTitle">' + item.title + '</h2></header>'
    + detailSection("Context", '<p>' + item.context + '</p>')
    + detailSection("The engineering challenge", '<p>' + item.challenge + '</p>')
    + detailSection("My contribution", '<ul>' + item.contribution.map(function (line) { return '<li>' + line + '</li>'; }).join("") + '</ul>')
    + detailSection("Engineering focus &amp; delivery evidence", '<p>' + item.engineeringFocus + '</p><p class="case-evidence">' + item.deliveryEvidence + '</p>')
    + detailSection("Technical areas involved", '<div class="tech-tags">' + item.technicalAreas.map(function (tag) { return '<span class="badge badge-stone">' + tag + '</span>'; }).join("") + '</div>')
    + detailSection("Measurable impact", '<ul>' + item.impact.map(function (line) { return '<li>' + line + '</li>'; }).join("") + '</ul>')
    + (item.id === "applied-ai" ? '<p class="case-study-footnote">This work is exploratory. No adoption or business outcome metrics are claimed.</p>' : "");
}

function detailSection(title, body) {
  return '<section class="case-study-section"><h3 class="case-study-h3">' + title + '</h3>' + body + '</section>';
}

function renderProjectDetail(project) {
  const metricCards = Object.entries(project.metrics || {}).map(function (entry) {
    return '<div class="project-detail-metric"><strong>' + entry[1] + '</strong><span>' + entry[0].replace(/([A-Z])/g, " $1") + '</span></div>';
  }).join("");
  const architecture = project.architectureDiagram
    ? detailSection(project.architectureTitle || "Project flow", '<div class="diagram-container"><pre><code>' + project.architectureDiagram + '</code></pre></div>')
    : "";
  const designDecisions = project.designDecisions
    ? detailSection("Design decisions", '<ul>' + project.designDecisions.map(function (decision) { return '<li>' + decision + '</li>'; }).join("") + '</ul>')
    : "";
  const projectLinks = [];
  if (project.liveLink) projectLinks.push('<a class="btn btn-terracotta" target="_blank" rel="noopener noreferrer" href="' + project.liveLink + '">Visit project ↗</a>');
  if (project.sourceLink) projectLinks.push('<a class="btn" target="_blank" rel="noopener noreferrer" href="' + project.sourceLink + '">View source on GitHub ↗</a>');

  return '<header class="case-study-header"><span class="badge badge-terracotta">' + project.category + '</span>'
    + '<h2 class="case-study-title" id="caseStudyTitle">' + project.title + '</h2><p class="section-desc">' + project.subtitle + '</p>'
    + '<div class="hero-meta">' + project.stack.map(function (skill) { return '<span class="badge badge-stone">' + skill + '</span>'; }).join("") + '</div>'
    + '<div class="project-detail-links">' + projectLinks.join("") + '</div></header>'
    + '<div class="project-detail-metrics">' + metricCards + '</div>'
    + detailSection("Context", '<p>' + project.problem + '</p>')
    + designDecisions
    + architecture
    + detailSection("What I built", '<p>' + project.solution + '</p>')
    + detailSection("Highlights", '<ul>' + project.outcomes.map(function (line) { return '<li>' + line + '</li>'; }).join("") + '</ul>');
}

function closeCaseStudy(updateHash) {
  const overlay = document.getElementById("modalOverlay");
  if (!overlay || !overlay.classList.contains("active")) return;
  overlay.classList.remove("active");
  overlay.setAttribute("aria-hidden", "true");
  overlay.inert = true;
  document.body.style.overflow = "";
  if (updateHash !== false && /^#\/(engineering|projects)\//.test(window.location.hash)) {
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
  }
  if (lastModalTrigger && typeof lastModalTrigger.focus === "function") lastModalTrigger.focus();
}

function initPortfolioVisitCount() {
  const register = document.getElementById("visitorRegister");
  const count = document.getElementById("portfolioVisitCount");
  if (!register || !count) return;

  fetch("/api/portfolio-visits")
    .then(function (response) {
      if (!response.ok) throw new Error("Visit count request failed");
      return response.json();
    })
    .then(function (result) {
      if (!result || !Number.isFinite(result.pageViews)) return;
      count.textContent = new Intl.NumberFormat().format(result.pageViews);
      register.hidden = false;
    })
    .catch(function () {});
}
