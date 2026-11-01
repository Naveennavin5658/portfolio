/**
 * PORTFOLIO APPLICATION LOGIC
 * Sai Naveen Srikaram | Backend Developer @ Ford Motor Company
 * Mentorship: https://www.revquix.com/u/sai_naveen
 * Direction: Cloud, DevOps, and Site Reliability Engineering roles.
 */

const PORTFOLIO_DATA = {
  hero: {
    name: "Sai Naveen Srikaram",
    role: "Backend Developer @ Ford Motor Company",
    location: "Tanuku, Andhra Pradesh",
    headline: "Backend engineer building deeper expertise in AWS, infrastructure as code, and reliable systems.",
    subhead: "After four years building production software, I’m focusing on cloud infrastructure and service delivery. AWS is my strength; Terraform and Docker are core tools in my workflow, and I’m currently learning Kubernetes. I also founded Geeky Monks Solutions to build useful digital products.",
    metrics: [
      { number: "4 Years", label: "Backend at Ford" },
      { number: "AWS", label: "Production Experience" },
      { number: "Terraform", label: "Infrastructure as Code" },
      { number: "Docker", label: "Container Delivery" }
    ]
  },

  expertise: [
    {
      category: "Backend & Distributed Systems",
      icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>',
      description: "Build Flask and NestJS services around clear API boundaries. Use guarded MongoDB updates for concurrent writes, Redis for hot reads, and Celery workers with Pub/Sub to move slow tasks off request paths.",
      tags: ["Flask", "NestJS", "MongoDB Atomic Updates", "Redis", "Celery", "Pub/Sub"]
    },
    {
      category: "AWS Cloud & Observability",
      icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
      description: "Production AWS work across compute (EC2), object storage (S3), serverless APIs (Lambda and API Gateway), access control (IAM), networking (VPC), relational data (RDS), and monitoring (CloudWatch). Use Dynatrace to inspect service health, request traces, dependencies, and performance signals during production investigations.",
      tags: ["EC2", "S3", "Lambda + API Gateway", "IAM", "VPC", "RDS", "CloudWatch", "Dynatrace"]
    },
    {
      category: "Terraform & Infrastructure as Code",
      icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',
      description: "Define reusable cloud infrastructure with Terraform modules and variables. Review plan output before applying changes, separate environment configuration, and keep provisioning repeatable through versioned code.",
      tags: ["Terraform Modules", "Variables", "Plan / Apply", "Environment Configuration"]
    },
    {
      category: "Containers & Platforms",
      icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 16.2A4.5 4.5 0 0 0 18 7.5a6 6 0 0 0-11.7 1.8A3.5 3.5 0 0 0 7 16.2z"/><path d="M8 20h8M10 17v3m4-3v3"/></svg>',
      description: "Build and run consistent container images with Docker; coordinate local multi-service stacks with Compose and work with OpenShift for managed container platforms. Kubernetes is an active learning area.",
      tags: ["Docker Images", "Compose", "OpenShift", "Kubernetes · Learning"]
    }
  ],

  skillCategories: [
    {
      name: "Cloud & Platforms",
      skills: [
        { name: "AWS", logo: "amazonwebservices/amazonwebservices-original.svg", status: "Production", details: "EC2, S3, Lambda, API Gateway, IAM, VPC, RDS, and CloudWatch." },
        { name: "GCP", logo: "googlecloud/googlecloud-original.svg", status: "Upskilling", details: "Building familiarity with Google Cloud services and platform concepts." },
        { name: "Vercel", logo: "vercel/vercel-original.svg", details: "Deploying web applications and serverless functions." },
        { name: "Cloudflare Pages", logo: "cloudflare/cloudflare-original.svg", details: "Hosting static sites and frontend applications." }
      ]
    },
    {
      name: "DevOps & Delivery",
      skills: [
        { name: "Terraform", logo: "terraform/terraform-original.svg", status: "Core strength", details: "Defining repeatable cloud infrastructure as code." },
        { name: "Docker", logo: "docker/docker-original.svg", status: "Core strength", details: "Packaging and running applications in containers." },
        { name: "Docker Compose", logo: "docker/docker-original.svg", details: "Running multi-service application environments." },
        { name: "GitHub Actions", logo: "githubactions/githubactions-original.svg", details: "Automating repository-based build and delivery workflows." },
        { name: "Maven", logo: "maven/maven-original.svg", details: "Managing Java builds, dependencies, and project lifecycles." },
        { name: "OpenShift", logo: "https://cdn.simpleicons.org/redhatopenshift", details: "Working with Red Hat's Kubernetes-based container application platform." },
        { name: "Kubernetes", logo: "kubernetes/kubernetes-plain.svg", status: "Learning", details: "Learning container orchestration and workload deployment." },
        { name: "CI/CD", logo: "githubactions/githubactions-original.svg", details: "Automating integration, testing, and delivery." }
      ]
    },
    {
      name: "Backend & APIs",
      skills: [
        { name: "Python", logo: "python/python-original.svg", details: "Building backend services and application logic." },
        { name: "FastAPI", logo: "fastapi/fastapi-original.svg", details: "Building APIs with Python and FastAPI." },
        { name: "Flask", logo: "flask/flask-original.svg", details: "Building lightweight Python APIs and services." },
        { name: "Django", logo: "django/django-plain.svg", details: "Building web applications with Django." },
        { name: "NestJS", logo: "nestjs/nestjs-original.svg", details: "Structuring server-side applications with NestJS." },
        { name: "Node.js", logo: "nodejs/nodejs-original.svg", details: "Running JavaScript on the server." },
        { name: "API Design", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/swagger/swagger-original.svg", details: "Designing clear, consistent service interfaces." },
        { name: "System Design", logo: "https://api.iconify.design/lucide/network.svg", details: "Reasoning about components, boundaries, and trade-offs." }
      ]
    },
    {
      name: "Data & Messaging",
      skills: [
        { name: "MongoDB", logo: "mongodb/mongodb-original.svg", details: "Document storage and atomic data operations." },
        { name: "PostgreSQL", logo: "postgresql/postgresql-original.svg", details: "Relational data modeling and SQL queries." },
        { name: "Redis", logo: "redis/redis-original.svg", details: "Caching, queues, and publish-subscribe messaging." },
        { name: "Celery", logo: "https://cdn.simpleicons.org/celery", details: "Processing asynchronous tasks in the background." },
        { name: "Pub/Sub", logo: "redis/redis-original.svg", details: "Sending event messages between services." },
        { name: "Audit Logging", logo: "https://api.iconify.design/lucide/notebook-pen.svg", details: "Recording important data and operational changes." },
        { name: "Atomic Concurrency", logo: "mongodb/mongodb-original.svg", details: "Protecting shared state with atomic database updates." }
      ]
    },
    {
      name: "Frontend",
      skills: [
        { name: "React", logo: "react/react-original.svg", details: "Building component-based application interfaces." },
        { name: "JavaScript", logo: "javascript/javascript-original.svg", details: "Adding behavior and interaction to web applications." },
        { name: "HTML5", logo: "html5/html5-original.svg", details: "Structuring accessible web content." },
        { name: "CSS3", logo: "css3/css3-original.svg", details: "Styling responsive layouts and interfaces." }
      ]
    },
    {
      name: "Reliability & Operations",
      skills: [
        { name: "Observability", logo: "https://api.iconify.design/lucide/activity.svg", details: "Using signals to understand service health and behavior." },
        { name: "Dynatrace", logo: "dynatrace/dynatrace-original.svg", details: "Inspecting traces, service health, dependencies, and performance signals." },
        { name: "Reliability Engineering", logo: "https://api.iconify.design/lucide/shield-check.svg", details: "Designing services for resilience and dependable operation." },
        { name: "Health Checks", logo: "https://api.iconify.design/lucide/heart-pulse.svg", details: "Detecting unhealthy services and dependencies." },
        { name: "Caching", logo: "redis/redis-original.svg", details: "Reducing repeated work and backend load." },
        { name: "Async Queues", logo: "https://cdn.simpleicons.org/celery", details: "Moving longer-running work out of request paths." },
        { name: "Incident Response", logo: "https://api.iconify.design/lucide/siren.svg", details: "Investigating service impact and coordinating recovery." }
      ]
    }
  ],

  projects: [
    {
      id: "ford-production-systems",
      title: "Production Cloud & Backend Engineering",
      subtitle: "Anonymized production experience at Ford",
      resumeLine: "Orchestrated an AWS-to-GCP migration for three internal tools with zero downtime and zero data loss; engineered Flask APIs for 2,000+ users and reduced timeouts by 30% through MongoDB optimization.",
      category: "Production Experience · Anonymized",
      badge: "Ford · Details Generalized",
      comingSoon: false,
      stack: ["AWS", "GCP", "Flask", "MongoDB", "IAM", "Dynatrace", "42Crunch"],
      metrics: { migration: "3 Internal Tools", downtime: "Zero", dataLoss: "Zero", apiUsers: "2,000+", timeouts: "30% Fewer" },
      problem: "Three internal back-office tools needed to move from AWS to GCP while preserving availability and data integrity. Separately, production APIs needed to handle growing usage, reduce timeouts, and strengthen inter-service authentication and API security.",
      architectureTitle: "Production Work Summary",
      architectureDiagram: `[ 3 internal tools ]
       AWS  --->  GCP
     zero downtime · zero data loss

[ Flask REST APIs ] ---> [ MongoDB ]
   2,000+ users · 30% fewer timeouts

[ 6 services ] ---> [ dynamically generated IAM tokens ]
[ 50+ APIs ] ---> [ 42Crunch security checks ]
[ Owned services ] ---> [ 99%+ uptime ]`,
      solution: "I coordinated cross-team planning and orchestration for the AWS-to-GCP migration of three internal back-office tools, completing it with zero downtime and no data loss. In related production work, I engineered Flask APIs serving more than 2,000 users and reduced API timeouts by 30% through MongoDB optimization. I also replaced hard-coded inter-service API keys with dynamically generated IAM tokens for six services and secured more than 50 APIs to enterprise standards with 42Crunch. Internal system names and implementation details are intentionally omitted.",
      outcomes: [
        "Migrated three internal back-office tools from AWS to GCP with zero downtime and zero data loss.",
        "Reduced API timeouts by 30% through MongoDB optimization for Flask APIs serving 2,000+ users.",
        "Replaced hard-coded API keys with dynamically generated IAM tokens across six services.",
        "Secured 50+ APIs with 42Crunch and maintained 99%+ uptime for owned services.",
        "Production details are generalized to respect employer confidentiality."
      ]
    },
    {
      id: "surgelink",
      title: "SurgeLink",
      subtitle: "Hospital capacity coordination prototype",
      resumeLine: "Designed and built a Docker Compose multi-service prototype for hospital capacity coordination, with guarded concurrent reservations, Redis caching, and asynchronous notifications.",
      category: "Independent Prototype · Distributed Systems",
      badge: "Independent Prototype",
      comingSoon: false,
      bannerImage: "assets/surgelink_banner.png",
      liveLink: "https://surge-link-swart.vercel.app/login",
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
      comingSoon: false,
      bannerImage: "assets/image.png",
      liveLink: "https://sfsschooltanuku.com/",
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
      comingSoon: false,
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
    },
  ],

  mentorship: {
    title: "1-on-1 Mentorship on RevQuix",
    revquixUrl: "https://www.revquix.com/u/sai_naveen",
    body: "Having gone from struggling with basic API routes to shipping production microservices at Ford, I actively mentor engineers 1-on-1 on RevQuix. I help developers master atomic concurrency, API design, caching, system design, and taking full feature ownership.",
    tags: ["RevQuix Verified Mentor", "Atomic Concurrency", "API Design", "Backend Systems"]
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
      title: "Terraform AWS Environment",
      description: "Planned lab: provision a small AWS environment with Terraform, publish its architecture, and include clear setup and teardown instructions."
    },
    {
      title: "Kubernetes Deployment Lab",
      description: "Learning lab: deploy a Dockerized service to Kubernetes and document Deployments, Services, probes, configuration, and resource limits."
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
  renderSkillsCarousel();
  renderProjectsGrid();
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

/* ===================== SKILL CAROUSEL ===================== */
function renderSkillsCarousel() {
  var track = document.getElementById('skillTrack');
  var playbackButton = document.getElementById('skillPlaybackToggle');
  if (!track || !playbackButton) return;

  var iconBase = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/';
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isPlaying = !reduceMotion;
  var direction = 1;
  var skills = PORTFOLIO_DATA.skillCategories.reduce(function (allSkills, category) {
    return allSkills.concat(category.skills);
  }, []);

  function setPlayback(playing) {
    isPlaying = playing;
    playbackButton.setAttribute('aria-pressed', String(playing));
    playbackButton.setAttribute('aria-label', playing ? 'Pause skills carousel' : 'Play skills carousel');
    playbackButton.title = playing ? 'Pause skills carousel' : 'Play skills carousel';
    playbackButton.innerHTML = playing
      ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>'
      : '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.8v14.4c0 .8.9 1.3 1.6.9l11-7.2a1.1 1.1 0 0 0 0-1.8l-11-7.2c-.7-.4-1.6.1-1.6.9Z"/></svg>';
  }

  function scrollSkills(stepDirection) {
    var firstCard = track.querySelector('.skill-card');
    if (!firstCard) return stepDirection;

    var gap = parseFloat(window.getComputedStyle(track).columnGap) || 0;
    var step = firstCard.getBoundingClientRect().width + gap;
    var maxScroll = track.scrollWidth - track.clientWidth;
    if (maxScroll <= 1) return stepDirection;

    var nextScroll = track.scrollLeft + stepDirection * step;
    if (stepDirection > 0 && nextScroll >= maxScroll - 1) {
      nextScroll = maxScroll;
      stepDirection = -1;
    } else if (stepDirection < 0 && nextScroll <= 1) {
      nextScroll = 0;
      stepDirection = 1;
    }

    track.scrollTo({ left: nextScroll, behavior: reduceMotion ? 'auto' : 'smooth' });
    return stepDirection;
  }

  function renderSkill(skill) {
    var isExternalLogo = skill.logo && skill.logo.indexOf('http') === 0;
    var logoUrl = skill.logo ? (isExternalLogo ? skill.logo : iconBase + skill.logo) : '';
    var logoHtml = logoUrl
      ? '<img class="skill-logo-image" src="' + logoUrl + '" alt="" loading="lazy">'
      : '';
    var fallback = '<span class="skill-logo-fallback" aria-hidden="true"' + (logoUrl ? ' hidden' : '') + '>'
      + (skill.mark || skill.name.slice(0, 2).toUpperCase()) + '</span>';
    var statusHtml = skill.status
      ? '<span class="skill-status">' + skill.status + '</span>'
      : '<span class="skill-status-placeholder" aria-hidden="true"></span>';
    var detailsHtml = skill.details
      ? '<p class="skill-details">' + skill.details + '</p>'
      : '';

    return '<article class="skill-card" role="listitem">'
      + '<div class="skill-logo">' + logoHtml + fallback + '</div>'
      + '<h3 class="skill-name">' + skill.name + '</h3>'
      + statusHtml
      + detailsHtml
      + '</article>';
  }

  function advanceSkills() {
    if (!isPlaying || track.matches(':hover') || track.matches(':focus-within')) return;
    direction = scrollSkills(direction);
  }

  track.innerHTML = skills.map(renderSkill).join('');
  track.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      direction = event.key === 'ArrowRight' ? 1 : -1;
      direction = scrollSkills(direction);
    }
  });
  track.addEventListener('error', function (event) {
    var image = event.target;
    if (image.matches('.skill-logo-image')) {
      image.hidden = true;
      image.nextElementSibling.hidden = false;
    }
  }, true);
  playbackButton.addEventListener('click', function () {
    setPlayback(!isPlaying);
  });

  setPlayback(isPlaying);
  window.setInterval(advanceSkills, 2400);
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
        + '<div class="case-study-section"><h3 class="case-study-h3">' + (proj.architectureTitle || 'System Architecture') + '</h3>'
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
