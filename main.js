// Featured projects. `repo` is the GitHub repo name; tags drive the filter chips.
const PROJECTS = [
  {
    title: "Local Data Lakehouse",
    repo: "data-lakehouse",
    desc: "Spark builds bronze, silver and gold Apache Iceberg tables on MinIO. Trino serves SQL; Streamlit shows metrics, quality checks and table snapshots.",
    flow: ["Spark", "Iceberg on MinIO", "Trino", "Streamlit"],
    tags: ["lakehouse"],
  },
  {
    title: "Charity Data Pipeline",
    repo: "charity_data_engineering_project",
    desc: "A medallion pipeline on Azure for donations, campaigns and volunteers: Airflow first, then Data Factory, into a Synapse star schema with Power BI on top.",
    flow: ["Data Factory", "ADLS medallion", "Synapse", "Power BI"],
    tags: ["azure", "lakehouse", "airflow"],
  },
  {
    title: "NYC Taxi on Synapse",
    repo: "NYC-Taxi-data-engineering-project",
    desc: "Spark takes NYC taxi trips from bronze to silver; serverless SQL and CETAS build the gold layer that Power BI reads.",
    flow: ["Synapse Spark", "Serverless SQL", "CETAS", "Power BI"],
    tags: ["azure", "lakehouse"],
  },
  {
    title: "Student Performance ETL",
    repo: "student_performance_datapipeline",
    desc: "Airflow 3 DAGs using assets and DAG versioning run Spark jobs and feed a Streamlit dashboard.",
    flow: ["Airflow 3", "Spark", "Streamlit"],
    tags: ["airflow"],
  },
  {
    title: "Real-Time IoT Pipeline",
    repo: "-Real-Time-IoT-Pipeline",
    desc: "Simulated sensor events stream through Kafka into Spark. Airflow orchestrates the run and backs results up to PostgreSQL.",
    flow: ["Kafka", "Spark Streaming", "PostgreSQL"],
    tags: ["streaming", "airflow"],
  },
  {
    title: "Customer Analytics Pipeline",
    repo: "cutomer_analytics_pipeline",
    desc: "Airflow in Docker loads synthetic customer data into Snowflake, then Python turns it into charts.",
    flow: ["Airflow", "Snowflake", "Python charts"],
    tags: ["airflow"],
  },
];

const USER = "mohamedmeqlad99";
const grid = document.getElementById("project-grid");

function card(p) {
  const el = document.createElement("article");
  el.className = "project";
  el.dataset.tags = p.tags.join(" ");
  el.innerHTML = `
    <h3><a href="https://github.com/${USER}/${p.repo}">${p.title}</a></h3>
    <p>${p.desc}</p>
    <ol class="flow" aria-label="Data flow">${p.flow.map((s) => `<li>${s}</li>`).join("")}</ol>
    <p class="project-foot"><span class="updated" data-repo="${p.repo}"></span><span class="arrow" aria-hidden="true">↗</span></p>`;
  return el;
}
PROJECTS.forEach((p) => grid.appendChild(card(p)));

// Filter chips
document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    const f = chip.dataset.filter;
    document.querySelectorAll(".chip").forEach((c) => {
      const on = c === chip;
      c.classList.toggle("is-on", on);
      c.setAttribute("aria-pressed", on);
    });
    grid.querySelectorAll(".project").forEach((el) => {
      el.hidden = f !== "all" && !el.dataset.tags.split(" ").includes(f);
    });
  });
});

// Last-updated dates from the public GitHub API; cards look fine without them.
fetch(`https://api.github.com/users/${USER}/repos?per_page=100`)
  .then((r) => (r.ok ? r.json() : []))
  .then((repos) => {
    const byName = Object.fromEntries(repos.map((r) => [r.name, r]));
    document.querySelectorAll(".updated").forEach((el) => {
      const r = byName[el.dataset.repo];
      if (!r) return;
      const d = new Date(r.pushed_at).toLocaleDateString("en", { month: "short", year: "numeric" });
      el.textContent = `updated ${d}${r.stargazers_count ? ` · ★ ${r.stargazers_count}` : ""}`;
    });
  })
  .catch(() => {});

// Theme toggle
const root = document.documentElement;
document.querySelector(".theme-toggle").addEventListener("click", () => {
  const dark = root.dataset.theme
    ? root.dataset.theme === "dark"
    : matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = dark ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
});

document.getElementById("year").textContent = new Date().getFullYear();

// Hero: replay the raw-to-gold run, one step at a time
const run = document.querySelector(".run");
if (run && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const STEPS = 10;
  const play = () => {
    for (let i = 1; i <= STEPS; i++) run.classList.remove(`s${i}`);
    run.classList.add("anim");
    for (let i = 1; i <= STEPS; i++) setTimeout(() => run.classList.add(`s${i}`), 600 + i * 650);
  };
  play();
  setInterval(play, 600 + STEPS * 650 + 4000);
}

// Reveal sections on scroll
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".section").forEach((s) => { s.classList.add("reveal"); io.observe(s); });
}
