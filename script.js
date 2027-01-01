/* ---------- Edit your content here ---------- */
const skills = [
  { title: "Programming", color: "var(--lav)", items: ["C", "C++", "Java", "Python"] },
  { title: "Web", color: "var(--mint)", items: ["HTML", "CSS", "JavaScript"] },
  { title: "Data & AI", color: "var(--peach)", items: ["Machine Learning", "SQL", "DBMS", "Tableau"] },
  { title: "Tools", color: "var(--sky)", items: ["Git", "GitHub", "Canva", "MS Office"] },
  { title: "Core", color: "var(--butter)", items: ["Data Structures", "Problem Solving", "Scrum"] },
  { title: "Languages", color: "var(--pink)", items: ["English", "Hindi"] }
];

const projects = [
  { name: "VYORA", repo: "VYORA", lang: "JavaScript", color: "var(--peach)",
    desc: "A multi-vendor marketplace with a React, Vite and Tailwind frontend, an Express and MongoDB backend, Cloudinary image uploads and Razorpay payments." },
  { name: "DocuMind", repo: "DocuMind", lang: "Python", color: "var(--lav)",
    desc: "A document question-answering project built with retrieval-augmented generation and a ChromaDB vector store." },
  { name: "AI Study Assistant", repo: "ai_study_assistant", lang: "JavaScript", color: "var(--mint)",
    desc: "A study helper that uses AI to support learning and revision." },
  { name: "EDA House Prices", repo: "EDA_House_Prices", lang: "Jupyter Notebook", color: "var(--peach)",
    desc: "Exploratory data analysis of the Ames housing dataset using Pandas and Seaborn." },
  { name: "Monte Carlo Portfolio Risk Simulator", repo: "Monte_Carlo_Portfolio_Risk_Simulator", lang: "Jupyter Notebook", color: "var(--sky)",
    desc: "Simulates thousands of possible outcomes to estimate the risk of an investment portfolio." },
  { name: "Student Marks Analysis", repo: "Student_marks_analysis", lang: "Jupyter Notebook", color: "var(--butter)",
    desc: "Analyses student marks to find patterns and summarise performance." },
  { name: "Student Productivity Dashboard", repo: "Studentproductivitydashboard", lang: "TypeScript", color: "var(--pink)",
    desc: "A dashboard that helps students track their productivity." }
];

const roles = ["Computer Science student", "AI & ML enthusiast", "Data explorer", "Hackathon participant"];
const GITHUB = "https://github.com/navyaa377/";

/* ---------- Hero name: letters pop in ---------- */
const nameEl = document.querySelector(".hero-name");
"Navya Maheshwari".split("").forEach((c, i) => {
  const s = document.createElement("span");
  s.className = "ch";
  s.textContent = c === " " ? "\u00A0" : c;
  s.style.animationDelay = `${i * 0.05}s`;
  nameEl.appendChild(s);
});

/* ---------- Typing effect ---------- */
const typed = document.getElementById("typed");
let r = 0, c = 0, deleting = false;
function type() {
  const word = roles[r];
  typed.textContent = word.slice(0, c);
  if (!deleting && c === word.length) { deleting = true; return setTimeout(type, 1400); }
  if (deleting && c === 0) { deleting = false; r = (r + 1) % roles.length; }
  c += deleting ? -1 : 1;
  setTimeout(type, deleting ? 40 : 80);
}
type();

/* ---------- Skills ---------- */
const skillBox = document.getElementById("skillGroups");
skills.forEach(g => {
  const d = document.createElement("div");
  d.className = "skill-group";
  d.style.background = g.color;
  d.innerHTML = `<h3>${g.title}</h3><div class="chips">${g.items.map(i => `<span class="chip">${i}</span>`).join("")}</div>`;
  skillBox.appendChild(d);
});

/* ---------- Projects + filters ---------- */
const grid = document.getElementById("projectGrid");
const filterBox = document.getElementById("filters");
const langs = ["All", ...new Set(projects.map(p => p.lang))];

function renderProjects(filter) {
  grid.innerHTML = "";
  projects.filter(p => filter === "All" || p.lang === filter).forEach((p, i) => {
    const a = document.createElement("a");
    a.className = "card";
    a.href = GITHUB + p.repo;
    a.target = "_blank";
    a.rel = "noopener";
    a.style.background = p.color;
    a.style.animationDelay = `${i * 0.07}s`;
    a.innerHTML = `<span class="tag">${p.lang}</span><h3>${p.name}</h3><p>${p.desc}</p><span class="go">View on GitHub</span>`;
    /* 3D tilt on hover */
    a.addEventListener("mousemove", e => {
      const b = a.getBoundingClientRect();
      const x = (e.clientX - b.left) / b.width - 0.5;
      const y = (e.clientY - b.top) / b.height - 0.5;
      a.style.transform = `perspective(700px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-6px)`;
    });
    a.addEventListener("mouseleave", () => (a.style.transform = ""));
    grid.appendChild(a);
  });
}
langs.forEach((l, i) => {
  const b = document.createElement("button");
  b.className = "filter" + (i === 0 ? " active" : "");
  b.textContent = l;
  b.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(f => f.classList.remove("active"));
    b.classList.add("active");
    renderProjects(l);
  });
  filterBox.appendChild(b);
});
renderProjects("All");

/* ---------- Scroll reveal + counters ---------- */
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add("show");
    en.target.querySelectorAll("[data-count]").forEach(el => {
      const target = +el.dataset.count;
      let n = 0;
      const t = setInterval(() => {
        el.textContent = ++n;
        if (n >= target) clearInterval(t);
      }, 120);
    });
    io.unobserve(en.target);
  });
}, { threshold: 0.2 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

/* ---------- Blobs follow the cursor + scroll progress ---------- */
const blobs = document.querySelectorAll(".blob");
document.querySelector(".hero").addEventListener("mousemove", e => {
  const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
  blobs.forEach((b, i) => (b.style.transform = `translate(${x * (i + 1) * 40}px, ${y * (i + 1) * 40}px)`));
});
const bar = document.getElementById("progress");
addEventListener("scroll", () => {
  const h = document.documentElement;
  bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + "%";
});
