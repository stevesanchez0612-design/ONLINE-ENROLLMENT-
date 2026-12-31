// ===== Admissions page. Replace the sample lists with ACLC's official ones =====
const BASE = ["PSA birth certificate", "Certificate of good moral character", "Recent ID photos"];
const REQUIREMENTS = {
  "Senior High School": {
    "New Student": ["Grade 10 report card (SF9)", ...BASE],
    "Transferee": ["Latest report card (SF9)", "Transfer credential", ...BASE],
    "Returning Student": ["Previous student ID or number", "Latest report card", "Clearance"]
  },
  "TESDA Diploma": {
    "New Student": ["High school report card or diploma", ...BASE],
    "Transferee": ["Transfer credential", "Transcript or certificate of grades", ...BASE],
    "Returning Student": ["Previous student ID or number", "Latest grades", "Clearance"]
  },
  "College": {
    "New Student": ["Grade 12 report card (SF9)", ...BASE],
    "Transferee": ["Honorable dismissal / transfer credential", "Transcript or certificate of grades", ...BASE],
    "Returning Student": ["Previous student ID or number", "Latest grades", "Clearance"]
  }
};
const STEPS = [
  ["Choose a program", "Pick your strand or college course."],
  ["Fill out the application", "Give your personal, school and guardian details."],
  ["Upload your documents", "Attach clear copies of your requirements."],
  ["Wait for review", "The registrar checks your application."],
  ["Enroll", "Once approved, complete your enrollment."]
];
const choice = { level: "College", type: "New Student" };

const page = document.createElement("section");
page.className = "programs admissions";
page.hidden = true;
view.after(page);

const options = (key, list) => list.map(v =>
  `<button data-key="${key}" data-value="${v}" aria-pressed="${choice[key] === v}">${v}</button>`).join("");

function draw() {
  page.innerHTML = `
    <p class="intro">Choose your level and applicant type to see what to prepare.</p>
    <div class="panel">
      <h3>1. I am applying for</h3>
      <div class="options">${options("level", Object.keys(REQUIREMENTS))}</div>
      <h3>2. I am a</h3>
      <div class="options">${options("type", Object.keys(REQUIREMENTS.College))}</div>
      <h3>Your requirements</h3>
      <ul class="checklist">${REQUIREMENTS[choice.level][choice.type].map(r => `<li>${r}</li>`).join("")}</ul>
      <p class="note">Sample list. To be confirmed by ACLC.</p>
    </div>
    <h3 class="section-title">How to apply</h3>
    <ol class="steps">${STEPS.map(([t, d]) => `<li><b>${t}</b><p>${d}</p></li>`).join("")}</ol>
    <div class="cta">
      <h3>Enrollment schedule and questions</h3>
      <p>Dates: [To be announced] · Registrar: [contact number and email]</p>
      <button class="button start">Start Application</button>
      <p role="status" class="status"></p>
    </div>`;
}

page.addEventListener("click", e => {
  const option = e.target.closest("[data-key]");
  if (option) {
    const { key, value } = option.dataset;
    choice[key] = value;
    draw();
    page.querySelector(`[data-value="${value}"]`).focus();
  } else if (e.target.closest(".start")) {
    page.querySelector(".status").textContent = "The online application form is not available yet.";
  }
});

function showAdmissions() {
  const on = location.hash === "#admissions";
  page.hidden = !on;
  if (!on) return;
  home.hidden = true;
  heading.textContent = "Admissions";
  crumb.innerHTML = '<a href="#">Home</a> » <span>Admissions</span>';
  document.title = "Admissions | ACLC College";
}
window.addEventListener("hashchange", showAdmissions);
search.addEventListener("keydown", e => { if (e.key === "Enter") showAdmissions(); });
draw();
showAdmissions();