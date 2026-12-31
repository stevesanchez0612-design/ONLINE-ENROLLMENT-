// ===== EDIT YOUR PROGRAMS HERE (everything in [brackets] is a placeholder) =====
function placeholder(label, number, duration) {
  return {
    name: `[${label} ${number} name]`,
    description: "[Placeholder: short description]",
    duration: duration,
    requirements: "[Placeholder: admission requirements]",
    careers: "[Placeholder: career or study paths]"
  };
}
const list = (label, duration) => [1, 2, 3].map(n => placeholder(label, n, duration));

// College programs. To use a real photo, save it in this folder as <id>.jpg (example: bsit.jpg)
const college = [
  ["bsit", "BS in Information Technology", "Networks, websites, databases and IT support.", "M15 15h50v32H15zM30 61h20M40 47v14"],
  ["bscs", "BS in Computer Science", "Programming, algorithms and software development.", "M28 22L14 38l14 16M52 22l14 16-14 16M45 16L35 60"],
  ["bshm", "BS in Hospitality Management", "Hotel, food service and guest relations operations.", "M12 54h56M18 54a22 22 0 0 1 44 0M40 32v-8M33 24h14"],
  ["bstm", "BS in Tourism Management", "Travel services, tours, events and destinations.", "M40 14a24 24 0 1 0 .1 0M16 38h48M40 14c-16 14-16 34 0 48M40 14c16 14 16 34 0 48"],
  ["bsba", "BS in Business Administration", "Majors: Marketing, Financial and Human Resource Management.", "M14 26h52v36H14zM30 26v-10h20v10M14 43h52"],
  ["bsa", "BS in Accountancy", "Financial accounting, auditing and taxation.", "M22 10h36v56H22zM30 19h20v11H30zM31 42h3M39 42h3M47 42h3M31 54h3M39 54h3M47 54h3"],
  ["bscrim", "BS in Criminology", "Law enforcement, investigation and forensics.", "M35 12a20 20 0 1 0 .1 0M49 46l18 19"],
  ["bsism", "BS in Industrial Security Management", "Security planning, safety and risk management.", "M40 10l24 9v17c0 15-10 25-24 31C26 61 16 51 16 36V19zM29 37l8 8 15-16"],
  ["bsentrep", "BS in Entrepreneurship", "Starting, funding and running a business.", "M40 10a18 18 0 0 0-10 33c3 3 3 6 3 10h14c0-4 0-7 3-10A18 18 0 0 0 40 10M34 60h12M36 67h8"]
].map(([id, name, description, icon]) => ({
  id, name, description, icon,
  img: `assets/images/college/${id}.jpg`,
  duration: "4 years",
  requirements: "[Placeholder: admission requirements]",
  careers: "[Placeholder: career paths]"
}));

// Senior High School strands grouped by track
const shsGroups = [
  {
    title: "Academic Track",
    items: [
      ["stem", "STEM (Science, Technology, Engineering, and Mathematics)", "Science, mathematics, engineering and technology foundations.", "2 years (Grades 11–12)", "M40 16v48M16 40h48M24 24l32 32M56 24L24 56", "stem.png"],
      ["abm", "ABM (Accountancy, Business, and Management)", "Accounting, business operations, finance and entrepreneurship.", "2 years (Grades 11–12)", "M14 26h52v36H14zM30 26v-10h20v10M14 43h52", "abm.png"],
      ["humss", "HUMSS (Humanities and Social Sciences)", "Communication, society, culture, governance and research.", "2 years (Grades 11–12)", "M16 20h48v40H16zM26 34h28M26 46h20", "humss.png"],
      ["gas", "GAS (General Academic Strand)", "Flexible college-prep strand across multiple disciplines. Confirm batch availability with admissions.", "2 years (Grades 11–12)", "M40 14l26 14-26 14-26-14zM24 36v14c0 6 32 6 32 0V36", "gas.png"]
    ]
  }
].map(group => ({
  title: group.title,
  programs: group.items.map(([id, name, description, duration, icon, img]) => ({
    id, name, description, duration, icon, img: `assets/images/shs/${img}`,
    requirements: "[Placeholder: admission requirements]",
    careers: "[Placeholder: college & career paths]"
  }))
}));

const shsPrograms = shsGroups.flatMap(g => g.programs);

// TESDA Diploma programs grouped by track
const tesdaGroups = [
  {
    title: "Hospitality, Tourism & Culinary Programs",
    items: [
      ["hrt", "Hospitality Technology / Hotel and Restaurant Technology", "Hotel, food service and hospitality operations.", "2-to-3-Year TESDA Diploma", "M12 54h56M18 54a22 22 0 0 1 44 0M40 32v-8M33 24h14"],
      ["cookery", "Cookery NC II", "Food preparation, cooking techniques and kitchen safety.", "TESDA NC II (477 hours)", "M22 34h36v26H22zM20 34a10 10 0 0 1 8-14 12 12 0 0 1 24 0 10 10 0 0 1 8 14", "cookery.png"],
      ["bartending", "Bartending NC II", "Beverage preparation, bar operations and guest service.", "TESDA NC II (approx. 286–438 hours)", "M18 16h44L40 42zM40 42v20M28 62h24", "bartending.png"],
      ["front-office", "Front Office Services NC II", "Guest check-in, reservations and reception operations.", "TESDA NC II (approx. 436–442 hours)", "M14 54h52M22 54a18 18 0 0 1 36 0M40 28v-6M35 22h10", "front-office.png"],
      ["housekeeping", "Housekeeping NC II", "Room preparation, sanitation and guest room care.", "TESDA NC II (approx. 436 hours)", "M14 48h52v12H14zM20 48v-14h40v14M28 34a6 6 0 0 1 12 0", "housekeeping.png"]
    ]
  },
  {
    title: "Business & Office Administration Programs",
    items: [
      ["office-admin", "Office Administration Technology", "Clerical systems, records and administrative support.", "3-Year TESDA Diploma", "M18 12h44v56H18zM28 28h24M28 40h24M28 52h16", "office-admin.png"],
      ["aat", "Associate in Accounting Technology (2-Year)", "Bookkeeping, financial reporting and office accounting.", "2 years", "M22 10h36v56H22zM30 19h20v11H30zM31 42h3M39 42h3M47 42h3M31 54h3M39 54h3M47 54h3", "aat.png"],
      ["bookkeeping", "Bookkeeping NC III", "Recording transactions, ledgers and financial statements.", "TESDA NC III (292 hours)", "M16 14h48v52H16zM26 28h28M26 40h28M26 52h18", "bookkeeping.png"]
    ]
  },
  {
    title: "Health & Care Programs",
    items: [
      ["practical-nursing", " Practical Nursing", "Patient care, vital signs and clinical nursing support.", "2 years", "M40 16v48M16 40h48", "practical-nursing.png"],
      ["caregiving", "Caregiving NC II", "Care and assistance for elderly, infants and patients.", "TESDA NC II (approx. 786 hours / 6 months)", "M40 62S14 44 14 26a13 13 0 0 1 26-3 13 13 0 0 1 26 3c0 18-26 36-26 36z", "caregiving.png"],
      ["healthcare-services", "Health Care Services NC II", "Hospital support, hygiene and patient assistance.", "TESDA NC II (1,494 hours)", "M16 42h12l8-18 8 34 8-16h12", "healthcare-services.png"]
    ]
  },
  {
    title: "IT & Web Development Programs",
    items: [
      ["wad", "Web Application Development (WAD)", "Building interactive websites and web applications.", "3-Year TESDA Diploma", "M28 22L14 38l14 16M52 22l14 16-14 16M45 16L35 60", "wad.png"],
      ["css", "Computer Systems Servicing NC II", "PC assembly, repair, OS setup and networking.", "TESDA NC II (280 hours)", "M15 15h50v32H15zM30 61h20M40 47v14", "css.png"],
      ["act", "Associate in Computer Technology (2-Year)", "Programming, computer hardware and IT applications.", "2 years", "M18 18h44v32H18zM12 58h56", "act.png"]
    ]
  }
].map(group => ({
  title: group.title,
  programs: group.items.map(([id, name, description, duration, icon, img]) => ({
    id, name, description, duration, icon, img: `assets/images/tesda/${img}`,
    requirements: "[Placeholder: admission requirements]",
    careers: "[Placeholder: career paths]"
  }))
}));

const tesdaPrograms = tesdaGroups.flatMap(g => g.programs);

// Shows <id>.jpg (or custom p.img) if present, otherwise a drawn illustration
function picture(p) {
  if (!p.id) return "";
  const art = "data:image/svg+xml," + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="180" viewBox="-40 -6 160 90"><rect x="-40" y="-6" width="160" height="90" fill="#16265c"/><circle cx="40" cy="39" r="37" fill="#c8202f"/><path d="${p.icon}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`);
  const file = p.img || `${p.id}.jpg`;
  return `<img class="pic" src="${file}" data-art="${art}" alt="${p.name}" onerror="this.onerror=null;this.src=this.dataset.art">`;
}

// id: [overview, subjects, careers, best suited for]  (separate list items with ; )
const DETAILS = {
  bsit: ["Focuses on developing, managing, securing and maintaining computer-based systems.", "Programming (Python, Java, etc.); Web and mobile application development; Database management (SQL); Computer networking; Cybersecurity fundamentals; Systems analysis and design; IT infrastructure and support", "Software developer; Web developer; Cybersecurity analyst; Network administrator; IT support specialist; Database administrator; Systems analyst", "Students interested in programming, computers, networking, software development and cybersecurity."],
  bscs: ["Focuses on the science behind computers, algorithms, computational systems and software.", "Advanced programming; Data structures and algorithms; Artificial intelligence; Machine learning; Software engineering; Computer architecture; Operating systems; Computational mathematics", "Software engineer; AI engineer; Machine learning engineer; Data scientist; Game developer; Research and development specialist", "Students who enjoy mathematics, logical problem-solving, programming, AI and developing complex software."],
  bsba: ["Teaches students how to operate, manage and develop businesses and organizations.", "Marketing management; Human resource management; Financial management; Business communication; Business economics; Operations management; Strategic management", "Business manager; Marketing specialist; Human resource officer; Sales manager; Operations supervisor; Business development officer", "Students interested in business operations, management, leadership and corporate careers."],
  bsa: ["Focuses on recording, examining, interpreting and reporting financial information.", "Financial accounting; Management accounting; Auditing; Taxation; Business law; Financial management; Accounting information systems", "Certified Public Accountant (after meeting licensure requirements); Auditor; Tax accountant; Financial analyst; Accounting officer; Budget analyst", "Students who enjoy mathematics, financial records, analysis and detailed work."],
  bsentrep: ["Focuses on creating, operating and growing businesses.", "Business planning; Entrepreneurial management; Product development; Marketing strategies; Business finance; Innovation and opportunity recognition; Small business management", "Business owner; Startup founder; Business development officer; Entrepreneurial consultant; Product manager; Business operations manager", "Students who want to establish their own businesses or manage entrepreneurial ventures."],
  bstm: ["Focuses on travel operations, tourism destinations, airlines and the tourism industry.", "Tourism principles; Airline and travel operations; Tour guiding; Travel agency management; Tourism marketing; Event management; International tourism; Customer service", "Flight attendant (subject to airline requirements); Travel consultant; Tour coordinator; Tourism officer; Tour guide; Airline ground staff; Events coordinator", "Students interested in traveling, aviation, customer service, tourism and interacting with people."],
  bshm: ["Focuses on hotel operations, restaurants, food services and guest management.", "Hotel and resort management; Front office operations; Housekeeping management; Food and beverage services; Food preparation; Hospitality marketing; Restaurant management; Event management", "Hotel manager; Restaurant manager; Front office supervisor; Food and beverage manager; Resort operations supervisor; Cruise ship hospitality staff; Events manager", "Students interested in hotels, restaurants, resorts, food services and customer experience."],
  bscrim: ["Studies crime, criminal behavior, law enforcement, investigation and the criminal justice system.", "Criminal law; Criminal investigation; Forensic science; Crime detection; Criminal sociology; Police organization and administration; Correctional administration; Crime prevention", "Police officer (subject to qualifications); Criminal investigator; Forensic personnel; Corrections officer; Law enforcement officer; Security investigator", "Students interested in law enforcement, criminal investigation, public safety and forensic science."],
  bsism: ["Focuses on protecting companies, facilities, people, assets and industrial operations.", "Security management; Risk assessment; Industrial safety; Security operations; Emergency management; Loss prevention; Physical security systems; Security investigation", "Security manager; Corporate security officer; Security operations supervisor; Risk management officer; Loss prevention officer; Safety and security coordinator", "Students interested in corporate security, facility protection, risk management and industrial safety."],

  // Senior High School - Academic Track
  stem: ["Prepares students for science, technology, engineering, mathematics and health-related college degrees.", "Pre-Calculus and Basic Calculus; General Biology; General Physics; General Chemistry; Statistics and Probability; Research in Daily Life", "Engineering (Civil, Computer, Electrical, etc.); Computer Science and IT; Architecture; Nursing and Medicine; Mathematics and Applied Sciences", "Students who enjoy science, math, experiments, problem-solving and technology."],
  abm: ["Focuses on the fundamentals of accounting, business, finance, marketing and management.", "Fundamentals of Accountancy, Business and Management; Business Math; Business Finance; Organization and Management; Principles of Marketing; Applied Economics", "BS in Accountancy; BS in Business Administration; BS in Entrepreneurship; Banking and Finance; Marketing and Management", "Students interested in business, finance, accounting, leadership and starting their own venture."],
  humss: ["Builds strong skills in communication, writing, social sciences, politics and human behavior.", "Creative Writing; Introduction to World Religions and Belief Systems; Philippine Politics and Governance; Disciplines and Ideas in the Social Sciences; Community Engagement; Trends, Networks and Critical Thinking", "Law and Legal Studies; Education; Psychology; Journalism and Communication; Public Administration; Social Work", "Students who enjoy writing, debating, reading, history, society and helping people."],
  gas: ["A flexible academic strand designed for students still exploring their preferred college course. Included in broader ACLC SHS listings — please confirm batch availability with admissions.", "Humanities electives; Social Science electives; Applied Economics; Organization and Management; Disaster Readiness and Risk Reduction; Research and Capstone projects", "Flexible pathway to Education, Liberal Arts, Management, Criminology, IT, Hospitality and other college programs", "Students who want a broad academic foundation while deciding on a specific college major."],

  // TESDA Diploma programs
  hrt: ["Develops practical skills in hotel, restaurant and hospitality service operations.", "Front office procedures; Food and beverage service; Housekeeping operations; Basic culinary skills; Customer relations; Workplace safety and sanitation", "Hotel staff; Restaurant supervisor; Dining room attendant; Hospitality associate; Guest relations officer", "Students who want hands-on training for careers in hotels, resorts and restaurants."],
  cookery: ["Prepares learners to cook, prepare and present dishes safely in commercial kitchens.", "Kitchen hygiene and food safety; Stocks, sauces and soups; Appetizers, salads and sandwiches; Meat, poultry and seafood dishes; Vegetable and egg dishes; Desserts and plating", "Commis chef; Line cook; Kitchen assistant; Catering cook; Food preparation specialist", "Students who enjoy cooking, food presentation and working in a fast-paced kitchen."],
  bartending: ["Covers preparing cocktails and non-alcoholic drinks, bar setup and responsible service.", "Bar tools and equipment; Beverage preparation and mixology; Wine and spirits service; Bar operations and inventory; Customer service; Responsible alcohol service", "Bartender; Barback; Beverage server; Bar supervisor; Cruise ship bar staff", "Students who enjoy mixology, customer interaction and hospitality environments."],
  "front-office": ["Trains learners to handle guest reservations, check-in/check-out and concierge duties.", "Hotel reservations; Reception and registration; Guest billing and cashiering; Concierge and bell services; Telephone and communication skills; Handling guest concerns", "Front desk agent; Receptionist; Reservation clerk; Concierge; Guest service associate", "Students who are organized, polite and enjoy welcoming and assisting guests."],
  housekeeping: ["Focuses on cleaning, maintaining and preparing guest rooms and public areas.", "Guest room preparation; Bed making and linen handling; Cleaning chemicals and equipment; Laundry and valet services; Public area sanitation; Safety and security procedures", "Room attendant; Housekeeping supervisor; Laundry attendant; Public area attendant; Resort housekeeping staff", "Students who are detail-oriented and take pride in cleanliness and guest comfort."],
  "office-admin": ["Builds practical office, documentation and administrative support skills.", "Business communication; Records and filing management; Office productivity software; Basic accounting and bookkeeping; Scheduling and coordination; Customer service", "Administrative assistant; Office clerk; Records officer; Executive assistant; Receptionist", "Students who are organized and interested in corporate or government office work."],
  aat: ["A two-year program covering bookkeeping, accounting systems and office finance.", "Financial accounting fundamentals; Bookkeeping and journalizing; Payroll and taxation basics; Accounting software; Business math; Office administration", "Accounting clerk; Bookkeeper; Billing specialist; Payroll assistant; Accounts payable/receivable clerk", "Students who like working with numbers, financial records and spreadsheets."],
  bookkeeping: ["Trains learners to record daily business transactions and prepare financial statements.", "Journalizing transactions; Posting to ledgers; Trial balance preparation; Financial statements; Bank reconciliation; Internal control and compliance", "Bookkeeper; Junior accountant; Accounting assistant; Financial records clerk; Tax preparation assistant", "Students who enjoy accuracy, organizing financial data and accounting work."],
  "practical-nursing": ["A two-year program focused on bedside patient care and clinical nursing support.", "Anatomy and physiology; Fundamentals of nursing care; Vital signs monitoring; Infection control; Pharmacology basics; Maternal, child and elderly care", "Practical nurse; Clinical care assistant; Ward aide; Nursing home assistant; Home health aide", "Students who are compassionate and want to work directly in healthcare."],
  caregiving: ["Trains learners to provide safe, compassionate care for infants, elderly and patients.", "Elderly and patient care; Infant and child care; Vital signs and medication reminders; Meal preparation and feeding; Hygiene and mobility assistance; Emergency and first aid basics", "Caregiver; Home care aide; Elderly care assistant; Nanny or child caregiver; Residential care worker", "Students who are patient, caring and motivated to help people in daily life."],
  "healthcare-services": ["Prepares learners to support hospitals and clinics with patient care and sanitation.", "Patient transport and assistance; Infection prevention and control; Bed making and hygiene support; Basic life support and first aid; Medical records basics; Workplace safety", "Hospital attendant; Nursing aide; Health care assistant; Clinic support staff; Orderly", "Students interested in assisting medical teams in hospitals, clinics or care facilities."],
  wad: ["Teaches learners to design, build and deploy modern websites and web applications.", "HTML, CSS and JavaScript; Responsive web design; Frontend frameworks; Backend development; Database integration; Version control (Git) and deployment", "Web developer; Frontend developer; Junior full-stack developer; UI developer; Freelance web designer", "Students who enjoy coding, design and building interactive websites and apps."],
  css: ["Covers installing, configuring, maintaining and troubleshooting computers and networks.", "Computer hardware assembly; Operating system installation; Network setup and cabling; Server configuration basics; Hardware and software troubleshooting; Occupational safety", "Computer technician; IT support specialist; Network installer; Hardware repair technician; Help desk associate", "Students who like hands-on work with computer parts, repairs and networking."],
  act: ["A two-year program covering core computing, programming and IT support skills.", "Computer programming fundamentals; Web development basics; Database management; Computer hardware and servicing; Networking fundamentals; Productivity software", "Junior programmer; IT support staff; Computer technician; Data encoder; Web assistant", "Students looking for a focused two-year path into technology and IT careers."]
};

function details(p) {
  const d = DETAILS[p.id] || [p.description, "[Placeholder: subjects]", p.careers, "[Placeholder]"];
  const items = (text, tag) => text.split("; ").map(t => `<${tag}>${t}</${tag}>`).join("");
  return `
    <div class="d-top">
      ${picture(p)}
      <div>
        <h3>${p.name}</h3>
        <p class="lead">${d[0]}</p>
        <div class="facts">
          <p><small>Duration</small><b>${p.duration}</b></p>
          <p><small>Admission requirements</small><b>To be confirmed</b></p>
        </div>
      </div>
    </div>
    <h4>What you’ll study</h4>
    <ol class="subjects">${items(d[1], "li")}</ol>
    <h4>Where it can take you</h4>
    <ul class="careers">${items(d[2], "li")}</ul>
    <aside class="fit"><h4>Is this program for you?</h4><p>${d[3]}</p></aside>
    <p class="note">General program information. The actual curriculum may differ.</p>`;
}

const CATEGORIES = {
  "shs": { title: "Senior High School", intro: "Explore our Senior High School tracks and strands.", groups: shsGroups, programs: shsPrograms },
  "tesda-diploma": { title: "TESDA Diploma", intro: "Explore our skills-focused hospitality, business, health care, and IT programs.", groups: tesdaGroups, programs: tesdaPrograms },
  "college": { title: "College", intro: "Choose a bachelor's degree program.", programs: college }
};

// ===== Dropdown =====
const drop = document.querySelector(".drop");
const dropBtn = document.querySelector(".drop-btn");
const desktop = window.matchMedia("(min-width: 1001px) and (hover: hover)");
let hovering = false;

function setDrop(open) {
  drop.classList.toggle("open", open);
  dropBtn.setAttribute("aria-expanded", open);
}
drop.addEventListener("mouseenter", () => { if (desktop.matches) { hovering = true; setDrop(true); } });
drop.addEventListener("mouseleave", () => { if (desktop.matches) { hovering = false; setDrop(false); } });
const dropMenu = document.querySelector(".drop-menu");
dropBtn.addEventListener("click", () => {
  setDrop(hovering || !drop.classList.contains("open"));
  dropMenu.classList.remove("pop");
  void dropMenu.offsetWidth;
  dropMenu.classList.add("pop");
});
document.addEventListener("click", e => { if (!drop.contains(e.target)) setDrop(false); });
drop.addEventListener("focusout", e => { if (e.relatedTarget && !drop.contains(e.relatedTarget)) setDrop(false); });
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && drop.classList.contains("open")) { setDrop(false); dropBtn.focus(); }
});

// ===== Pages (address looks like #college or #college/2) =====
const home = document.querySelector("main");
const view = document.getElementById("programs");
const heading = document.querySelector(".title h1");
const crumb = document.querySelector(".crumb");

function cardHTML(p, key, index) {
  return `
    <article class="card">
      ${picture(p)}
      <h3>${p.name}</h3>
      <p>${p.description}</p>
      <p><strong>Duration:</strong> ${p.duration}</p>
      <a class="button" href="#${key}/${index + 1}">View Details</a>
    </article>`;
}

function render() {
  const [key, number] = location.hash.slice(1).split("/");
  const category = CATEGORIES[key];
  const program = category && category.programs[number - 1];

  home.hidden = !!category;
  view.hidden = !category;
  drop.querySelectorAll("a").forEach(a =>
    a.toggleAttribute("aria-current", a.getAttribute("href") === `#${key}`));

  if (!category) {
    heading.textContent = "Enrollment Portal";
    crumb.innerHTML = '<a href="#">Home</a> » <span>Enrollment Portal</span>';
    document.title = "Enrollment Portal | ACLC College";
    return;
  }

  heading.textContent = category.title;
  document.title = `${category.title} | ACLC College`;
  crumb.innerHTML = `<a href="#">Home</a> » ` + (program
    ? `<a href="#${key}">${category.title}</a> » <span>${program.name}</span>`
    : `<span>${category.title}</span>`);

  if (program) {
    view.innerHTML = `<article class="detail">
      ${details(program)}
      <a class="button" href="#${key}">Back to ${category.title}</a>
    </article>`;
    return;
  }

  let body;
  if (category.groups) {
    let idx = 0;
    body = category.groups.map(g => `
      <h3 class="group-title">${g.title}</h3>
      <div class="cards">${g.programs.map(p => cardHTML(p, key, idx++)).join("")}</div>
    `).join("");
  } else {
    body = `<div class="cards">${category.programs.map((p, i) => cardHTML(p, key, i)).join("")}</div>`;
  }

  view.innerHTML = `<p class="intro">${category.intro}</p>${body}
    <p style="margin-top:36px"><a class="button" href="#">Back to Enrollment Portal</a></p>`;
}

window.addEventListener("hashchange", () => {
  render();
  setDrop(false);
  menu.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", false);
  window.scrollTo(0, 0);
});

search.addEventListener("keydown", e => {
  if (e.key === "Enter" && search.value.trim() && home.hidden) {
    history.pushState(null, "", "#");
    render();
    message.scrollIntoView();
  }
});

render();