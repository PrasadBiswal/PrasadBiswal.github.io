/*
 * Portfolio content. Edit this file to update the site; no build step needed.
 *
 * To showcase a new project: add an object to `featured` below.
 * Every public repository also appears automatically in "All repositories",
 * fetched live from GitHub when the page loads.
 */
window.PORTFOLIO = {
  github: "PrasadBiswal",
  linkedin: "https://www.linkedin.com/in/debiprasadbiswal/",

  stats: [
    { value: "3.5+", label: "years in .NET, SQL Server & cloud delivery" },
    { value: "22", label: ".NET microservices built across two platforms" },
    { value: "101", label: "automated tests in Orbitcart, no database needed" },
    { value: "7", label: "public repositories", live: "public_repos" }
  ],

  featured: [
    {
      name: "Orbitcart",
      status: "In progress",
      tagline: "12-service e-commerce platform on AWS EKS, built as a multi-repo platform.",
      description:
        "Twelve .NET 10 microservices (identity, catalog, pricing, inventory, cart, orders, payments, shipping, notifications, reviews, reporting and customers), each with its own SQL Server database, delivered with GitOps to AWS EKS.",
      highlights: [
        "Minimal APIs on .NET 10 LTS with EF Core 10; one database per service",
        "Health probes, Prometheus /metrics and OpenTelemetry traces on every service",
        "JWT auth with refresh tokens, RFC 9457 problem details, resilient HTTP clients",
        "101 xUnit tests plus an end-to-end Postman / Newman collection"
      ],
      stack: [".NET 10", "EF Core", "SQL Server", "GitHub Actions", "gitleaks", "Terraform", "Terragrunt", "Ansible", "ArgoCD", "Helm", "AWS EKS"],
      repo: "orbitcart-commerce",
      related: [
        { label: "Pipelines", repo: "orbitcart-platform-pipelines" },
        { label: "Terraform modules", repo: "orbitcart-terraform-modules" },
        { label: "Live envs", repo: "orbitcart-infra-live" },
        { label: "GitOps", repo: "orbitcart-gitops" }
      ]
    },
    {
      name: "AegisFlow",
      status: "Services complete",
      tagline: "Ten .NET microservices on a shared platform, from Docker Compose to EKS.",
      description:
        "A monorepo of 10 services (users, catalog, inventory, cart, orders, payments, shipping, notifications, reviews, reporting), each owning its database, with CI, infrastructure as code and GitOps delivery to AWS.",
      highlights: [
        "Every service has endpoints, validation, business rules and tests",
        "EF Core migrations run as a one-off step: a Compose service locally, a Kubernetes Job in the cluster",
        "Terraform on AWS: VPC, EKS, RDS and ECR, with GitHub OIDC",
        "One shared Helm chart for all services, released through ArgoCD"
      ],
      stack: [".NET", "Docker Compose", "SQL Server", "GitHub Actions", "Trivy", "Terraform", "AWS EKS", "RDS", "ECR", "Helm", "ArgoCD"],
      repo: "aegisflow-microservices-monorepo"
    }
  ],

  skills: [
    { group: "Cloud & Infrastructure", items: ["AWS", "Azure", "Terraform", "Terragrunt", "Linux", "Networking"] },
    { group: "DevOps & CI/CD", items: ["Docker", "Kubernetes", "GitHub Actions", "Jenkins", "Helm", "ArgoCD", "GitOps"] },
    { group: "SRE & Observability", items: ["Prometheus", "Grafana", "OpenTelemetry", "Logging", "Distributed tracing"] },
    { group: "Backend & Databases", items: [".NET", "C#", "ASP.NET Core", "EF Core", "SQL Server"] },
    { group: "Programming & Automation", items: ["Python", "Bash", "PowerShell", "Ansible"] },
    { group: "Security & AI Infrastructure", items: ["IAM", "DevSecOps", "Container security", "LLM infrastructure", "Agentic systems"] }
  ],

  exploring: ["Platform Engineering", "Site Reliability Engineering", "DevSecOps", "AI infrastructure"],

  // Repositories left out of the live "All repositories" grid.
  hideRepos: ["PrasadBiswal", "PrasadBiswal.github.io"]
};
