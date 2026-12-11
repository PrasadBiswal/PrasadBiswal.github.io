(function () {
  "use strict";

  var P = window.PORTFOLIO;
  var GH = "https://github.com/" + P.github + "/";

  var LANG_COLORS = {
    "C#": "#3fb950", "HCL": "#844FBA", "Dockerfile": "#5c7b8a", "Python": "#3572A5",
    "Shell": "#89e051", "PowerShell": "#5391FE", "JavaScript": "#f1e05a", "TypeScript": "#3178c6",
    "Go": "#00ADD8", "Go Template": "#00ADD8", "HTML": "#e34c26", "CSS": "#663399", "YAML": "#cb171e",
    "Java": "#b07219", "Rust": "#dea584", "Smarty": "#f0c040", "Mustache": "#724b3b"
  };

  // Used when the GitHub API can't be reached (offline, or rate limited).
  var FALLBACK_REPOS = [
    { name: "orbitcart-commerce", description: "Orbitcart: 12 .NET microservices for e-commerce, delivered with GitOps to AWS EKS", language: "C#", stargazers_count: 0, pushed_at: "2026-12-07T00:00:00Z" },
    { name: "aegisflow-microservices-monorepo", description: "Enterprise monorepo housing 10 microservices with GitOps & GitHub Actions.", language: "C#", stargazers_count: 0, pushed_at: "2026-11-17T00:00:00Z" },
    { name: "orbitcart-platform-pipelines", description: "Orbitcart: reusable, versioned GitHub Actions workflows", language: null, stargazers_count: 0, pushed_at: "2026-11-17T00:00:00Z" },
    { name: "orbitcart-gitops", description: "orbitcart: ArgoCD desired state (Helm chart, add-ons, image tags)", language: null, stargazers_count: 0, pushed_at: "2026-11-17T00:00:00Z" },
    { name: "orbitcart-infra-live", description: "Orbitcart: Terragrunt live environments + Ansible", language: null, stargazers_count: 0, pushed_at: "2026-11-17T00:00:00Z" },
    { name: "orbitcart-terraform-modules", description: "Orbitcart: Terraform modules (VPC, EKS, ECR, RDS, bastion, OIDC)", language: null, stargazers_count: 0, pushed_at: "2026-11-17T00:00:00Z" }
  ];

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function $(id) { return document.getElementById(id); }

  /* ---------- Stats ---------- */
  function renderStats() {
    $("stats").innerHTML = P.stats.map(function (s) {
      var v = esc(s.value).replace("+", '<span class="plus">+</span>');
      return '<div class="stat reveal"><div class="stat-value"' + (s.live ? ' data-live="' + esc(s.live) + '"' : "") + ">" + v +
        '</div><div class="stat-label">' + esc(s.label) + "</div></div>";
    }).join("");
  }

  /* ---------- About: exploring ---------- */
  function renderExploring() {
    $("exploring").innerHTML = P.exploring.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("");
  }

  /* ---------- Featured projects ---------- */
  function badgeClass(status) {
    var s = (status || "").toLowerCase();
    if (s.indexOf("progress") > -1 || s.indexOf("building") > -1) return "badge live";
    if (s) return "badge done";
    return "badge";
  }
  function renderFeatured() {
    $("featured").innerHTML = P.featured.map(function (p) {
      var related = p.related && p.related.length
        ? '<div class="related"><span class="label">Repos</span>' + p.related.map(function (r) {
            return '<a href="' + GH + esc(r.repo) + '" target="_blank" rel="noopener">' + esc(r.label) + "</a>";
          }).join("") + "</div>"
        : "";
      var links = '<div class="project-links">' +
        (p.repo ? '<a class="btn" href="' + GH + esc(p.repo) + '" target="_blank" rel="noopener">View code →</a>' : "") +
        (p.demo ? '<a class="btn btn-primary" href="' + esc(p.demo) + '" target="_blank" rel="noopener">Live demo</a>' : "") +
        "</div>";
      return '<article class="project reveal">' +
        "<div>" +
          '<div class="project-head"><h3>' + esc(p.name) + "</h3>" + (p.status ? '<span class="' + badgeClass(p.status) + '">' + esc(p.status) + "</span>" : "") + "</div>" +
          '<p class="tagline">' + esc(p.tagline) + "</p>" +
          '<p class="desc">' + esc(p.description) + "</p>" +
          links + related +
        "</div>" +
        "<div>" +
          '<ul class="highlights">' + (p.highlights || []).map(function (h) { return "<li>" + esc(h) + "</li>"; }).join("") + "</ul>" +
          '<div class="tags">' + (p.stack || []).map(function (t) { return '<span class="tag">' + esc(t) + "</span>"; }).join("") + "</div>" +
        "</div>" +
      "</article>";
    }).join("");
  }

  /* ---------- Skills ---------- */
  function renderSkills() {
    $("skill-grid").innerHTML = P.skills.map(function (g) {
      return '<div class="skill-card reveal"><h3>' + esc(g.group) + '</h3><div class="tags">' +
        g.items.map(function (i) { return '<span class="tag">' + esc(i) + "</span>"; }).join("") +
        "</div></div>";
    }).join("");
  }

  /* ---------- Live repositories ---------- */
  function timeAgo(iso) {
    var d = (Date.now() - new Date(iso).getTime()) / 1000;
    var units = [["year", 31536000], ["month", 2592000], ["week", 604800], ["day", 86400], ["hour", 3600], ["minute", 60]];
    for (var i = 0; i < units.length; i++) {
      var n = Math.floor(d / units[i][1]);
      if (n >= 1) return n + " " + units[i][0] + (n > 1 ? "s" : "") + " ago";
    }
    return "just now";
  }
  var REPO_ICON = '<svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16"><path fill="currentColor" d="M2 2.5A2.5 2.5 0 014.5 0h8.75a.75.75 0 01.75.75v12.5a.75.75 0 01-.75.75h-2.5a.75.75 0 010-1.5h1.75v-2h-8a1 1 0 00-.71 1.71.75.75 0 01-1.07 1.05A2.5 2.5 0 012 11.5v-9zm10.5-1h-8a1 1 0 00-1 1v6.71A2.5 2.5 0 014.5 9h8V1.5zM5 12.25v3.25a.25.25 0 00.4.2l1.45-1.09a.25.25 0 01.3 0l1.45 1.09a.25.25 0 00.4-.2v-3.25a.25.25 0 00-.25-.25h-3.5a.25.25 0 00-.25.25z"/></svg>';

  function renderRepos(repos) {
    var hide = P.hideRepos.map(function (n) { return n.toLowerCase(); });
    var list = repos
      .filter(function (r) { return !r.fork && hide.indexOf(r.name.toLowerCase()) === -1; })
      .sort(function (a, b) { return new Date(b.pushed_at) - new Date(a.pushed_at); });

    if (!list.length) {
      $("repo-grid").innerHTML = '<p class="loading">No public repositories yet.</p>';
      return;
    }
    $("repo-grid").innerHTML = list.map(function (r) {
      var lang = r.language
        ? '<span><span class="lang-dot" style="background:' + (LANG_COLORS[r.language] || "#8b98a8") + '"></span>' + esc(r.language) + "</span>"
        : "";
      var stars = r.stargazers_count ? "<span>★ " + r.stargazers_count + "</span>" : "";
      return '<a class="repo" href="' + GH + encodeURIComponent(r.name) + '" target="_blank" rel="noopener">' +
        '<span class="repo-name">' + REPO_ICON + esc(r.name) + "</span>" +
        '<p class="repo-desc">' + esc(r.description || "No description yet.") + "</p>" +
        '<span class="repo-meta">' + lang + stars + "<span>Updated " + timeAgo(r.pushed_at) + "</span></span>" +
      "</a>";
    }).join("");
  }

  function updateRepoStat(count) {
    var el = document.querySelector('[data-live="public_repos"]');
    if (el && count) el.textContent = count;
  }

  function loadRepos() {
    var key = "gh-repos-" + P.github;
    try {
      var cached = JSON.parse(sessionStorage.getItem(key) || "null");
      if (cached && Date.now() - cached.t < 10 * 60 * 1000) {
        renderRepos(cached.repos); updateRepoStat(cached.repos.length); return;
      }
    } catch (e) { /* ignore */ }

    fetch("https://api.github.com/users/" + encodeURIComponent(P.github) + "/repos?per_page=100&type=owner", {
      headers: { Accept: "application/vnd.github+json" }
    })
      .then(function (res) { if (!res.ok) throw new Error(res.status); return res.json(); })
      .then(function (repos) {
        try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), repos: repos })); } catch (e) { /* ignore */ }
        renderRepos(repos);
        updateRepoStat(repos.length);
      })
      .catch(function () { renderRepos(FALLBACK_REPOS); });
  }

  /* ---------- UI ---------- */
  function initNav() {
    var nav = document.querySelector(".nav");
    var btn = document.querySelector(".menu-btn");
    var links = $("nav-links");
    function onScroll() { nav.classList.toggle("scrolled", window.scrollY > 8); }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    btn.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        links.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
        btn.setAttribute("aria-label", "Open menu");
      }
    });
  }

  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }

  $("year").textContent = new Date().getFullYear();
  renderStats();
  renderExploring();
  renderFeatured();
  renderSkills();
  initNav();
  initReveal();
  loadRepos();
})();
