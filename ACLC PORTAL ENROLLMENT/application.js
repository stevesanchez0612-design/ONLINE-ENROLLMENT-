// ===== Phase 2: student application (DEMO: nothing is sent to the school) =====
// Which section of programs.js holds the choices for each level
const LEVEL_KEYS = { "Senior High School": "shs", "TESDA Diploma": "tesda-diploma", "College": "college" };
const appPage = document.createElement("section");
appPage.className = "programs apply-page";
appPage.hidden = true;
view.after(appPage);

const field = (label, name, type = "text", required = true) =>
  `<label>${label}<input name="${name}" type="${type}"${required ? " required" : ""}></label>`;
const select = (label, name, list) =>
  `<label>${label}<select name="${name}" required>${list.map(v => `<option>${v}</option>`).join("")}</select></label>`;
const safe = t => String(t).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);

const PAGES = [
  ["Applicant type", select("Level", "Level", Object.keys(LEVEL_KEYS)) + select("I am a", "Applicant type", ["New Student", "Transferee", "Returning Student"])],
  ["Personal information", field("First name", "First name") + field("Middle name", "Middle name", "text", false) + field("Last name", "Last name") + field("Birth date", "Birth date", "date") + select("Sex", "Sex", ["Female", "Male"]) + field("Mobile number", "Mobile number", "tel") + field("Email", "Email", "email") + field("Home address", "Address")],
  ["Educational background", field("Last school attended", "Last school") + field("School address", "School address") + field("Last grade or year level", "Last level") + field("School year", "School year")],
  ["Parent or guardian", field("Full name", "Guardian name") + field("Relationship", "Relationship") + field("Mobile number", "Guardian mobile", "tel")],
  ["Program or strand", `<label>Choose one<select name="Program" required></select></label>`],
  ["Documents", `<div class="docs"></div>`],
  ["Review and submit", `<dl class="review"></dl><label class="consent"><input type="checkbox" required>I agree that ACLC may collect and use this information to process my application, as required by the Data Privacy Act of 2012.</label>`]
];
let step = 0;

function newForm() {
  step = 0;
  appPage.innerHTML = `
    <p class="demo">Demo only. Please use made-up information and sample files.</p>
    <p><a class="track-link" href="#track">Already applied? Track your application</a></p>
    <form class="panel" novalidate>
      <p class="progress"></p><progress max="${PAGES.length}"></progress>
      ${PAGES.map(([title, body]) => `<fieldset><legend>${title}</legend>${body}</fieldset>`).join("")}
      <div class="nav-buttons"><button type="button" class="back">Back</button><button class="button next">Next</button></div>
    </form>`;
  const form = appPage.querySelector("form");
  form.elements["Level"].value = choice.level;
  form.elements["Applicant type"].value = choice.type;
  update(form);
  showStep(form);
}

// Program list and required documents depend on level and applicant type
function update(form) {
  const level = form.elements["Level"].value, type = form.elements["Applicant type"].value;
  const names = (CATEGORIES[LEVEL_KEYS[level]]?.programs || []).map(p => p.name.trim());
  form.elements["Program"].innerHTML = `<option value="">Select...</option>` + names.map(n => `<option>${n}</option>`).join("");
  form.querySelector(".docs").innerHTML = REQUIREMENTS[level][type].map(r =>
    `<label>${r}<input type="file" accept="image/*,.pdf" required><span class="preview"></span></label>`).join("");
}

function showStep(form) {
  form.querySelectorAll("fieldset").forEach((f, i) => f.hidden = i !== step);
  form.querySelector(".progress").textContent = `Step ${step + 1} of ${PAGES.length}`;
  form.querySelector("progress").value = step + 1;
  form.querySelector(".back").hidden = step === 0;
  form.querySelector(".next").textContent = step === PAGES.length - 1 ? "Submit application" : "Next";
  if (step === PAGES.length - 1) {
    form.querySelector(".review").innerHTML = [...new FormData(form)]
      .map(([k, v]) => `<dt>${k}</dt><dd>${safe(v) || "-"}</dd>`).join("");
  }
}

appPage.addEventListener("change", e => {
  const el = e.target;
  if (el.name === "Level" || el.name === "Applicant type") update(el.form);
  if (el.type === "file") {
    const file = el.files[0], box = el.nextElementSibling;
    box.innerHTML = !file ? "" : file.type.startsWith("image/")
      ? `<img src="${URL.createObjectURL(file)}" alt="Preview">` : `Selected: ${safe(file.name)}`;
  }
});

appPage.addEventListener("click", e => {
  if (e.target.closest(".back")) { step--; showStep(e.target.form); }
  if (e.target.closest(".again")) newForm();
});

appPage.addEventListener("submit", e => {
  e.preventDefault();
  const form = e.target;
  if (form.classList.contains("tracker")) return track(form);
  const current = form.querySelectorAll("fieldset")[step];
  if (![...current.querySelectorAll("input, select")].every(el => el.reportValidity())) return;
  if (step < PAGES.length - 1) { step++; showStep(form); window.scrollTo(0, 0); return; }

  const ref = `ACLC-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
  // Only non-personal details are saved, and only in this browser
  const saved = { status: "Submitted, waiting for review", program: form.elements["Program"].value };
  let note = "";
  try { localStorage.setItem(ref, JSON.stringify(saved)); }
  catch { note = "This browser could not save it for tracking."; }
  appPage.innerHTML = `<div class="panel done"><h3>Application submitted (demo)</h3>
    <p>Your reference number:</p><p class="ref">${ref}</p><p>${note}</p>
    <p><a class="button" href="#track">Track application</a> <button class="button again">New application</button></p></div>`;
});

function track(form) {
  let found = null;
  try { found = JSON.parse(localStorage.getItem(form.elements.ref.value.trim().toUpperCase())); } catch {}
  form.querySelector(".result").textContent = found
    ? `${found.program}: ${found.status}` : "No application found with that number in this browser.";
}

function showApply() {
  const hash = location.hash;
  const on = hash === "#apply" || hash === "#track";
  appPage.hidden = !on;
  if (!on) return;
  if (hash === "#track") {
    appPage.innerHTML = `<form class="panel tracker"><label>Reference number<input name="ref" required placeholder="ACLC-2027-123456"></label>
      <button class="button">Check status</button><p class="result" role="status"></p><a class="track-link" href="#apply">Back to application</a></form>`;
  } else if (!appPage.querySelector("fieldset")) newForm();
  home.hidden = true;
  const title = hash === "#track" ? "Track Application" : "Apply Online";
  heading.textContent = title;
  crumb.innerHTML = `<a href="#">Home</a> » <a href="#admissions">Admissions</a> » <span>${title}</span>`;
  document.title = `${title} | ACLC College`;
}

// The "Start Application" button on the Admissions page opens the form
document.addEventListener("click", e => {
  if (e.target.closest(".start")) { e.stopPropagation(); location.hash = "apply"; }
}, true);
window.addEventListener("hashchange", showApply);
search.addEventListener("keydown", e => { if (e.key === "Enter") showApply(); });
showApply();

// ===== "Apply Now" shortcut on every program details page =====
function addShortcut() {
  const [key, number] = location.hash.slice(1).split("/");
  const level = Object.keys(LEVEL_KEYS).find(l => LEVEL_KEYS[l] === key);
  const detail = view.querySelector(".detail");
  if (!level || !number || !detail || detail.querySelector(".apply-this")) return;
  const button = `<button type="button" class="button apply-this">Apply Now</button>`;
  detail.querySelector(":scope > a.button").insertAdjacentHTML("beforebegin", `<div class="apply-cta">${button}</div>`);
}

view.addEventListener("click", e => {
  if (!e.target.closest(".apply-this")) return;
  const [key, number] = location.hash.slice(1).split("/");
  choice.level = Object.keys(LEVEL_KEYS).find(l => LEVEL_KEYS[l] === key);
  if (!appPage.querySelector("fieldset")) newForm(); // keeps anything already typed
  const form = appPage.querySelector("form:not(.tracker)");
  form.elements["Level"].value = choice.level;
  update(form);
  form.elements["Program"].value = CATEGORIES[key].programs[number - 1].name.trim();
  step = 0;
  showStep(form);
  location.hash = "apply";
});
window.addEventListener("hashchange", addShortcut);
addShortcut();