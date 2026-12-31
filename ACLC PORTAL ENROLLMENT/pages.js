// ===== About, Contact and footer. Replace everything in [brackets] =====
const INFO = {
  about: ["About ACLC", `
    <p class="intro">ACLC College of Tacloban.</p>
    <div class="cards">
      <article class="card"><h3>Our history</h3><p>ACLC College (AMA Computer Learning Center) is a leading Philippine educational institution and a proud member of the AMA Education System,founded by Dr. Amable R. Aguiluz V in the late 1980s to make quality computer education accessible across the country.<br>
       Originally established to offer short-term technical and vocational training, ACLC has grown into a nationwide network of campuses providing<br>
        Senior High School tracks, two-year associate programs, TESDA-accredited courses, and four-year bachelor’s degrees in fields like Information Technology, Business Administration, Accountancy, Hospitality Management, and Criminology. <br>
       Guided by an industry-aligned curriculum, ACLC equips students with practical,
      <br> real-world skills and global competitiveness to thrive in today's technology-driven workforce.</p></article>
      <article class="card"><h3>Mission</h3><p>Deliver well-rounded, internationally recognized IT-focused education across all academic levels and fields.<br>
       This aims to develop skilled professionals and leaders who serve scientific progress, support community welfare, and fulfill their potential to honor God.</p></article>
      <article class="card"><h3>Vision</h3><p> Stand as the top global provider of relevant,<br>
       internationally accredited information technology education and related services.</p></article>
    </div>`],
  contact: ["Contact Us", `
    <p class="intro">Questions about enrollment? Reach the school here.</p>
    <div class="cards">
      <article class="card"><h3>Visit</h3><p>[Campus address]<br>Tacloban City</p></article>
      <article class="card"><h3>Call or email</h3><p>[Contact number]<br>[Official email]</p></article>
      <article class="card"><h3>Office hours</h3><p>[Days and hours]</p></article>
    </div>`]
};

const infoPage = document.createElement("section");
infoPage.className = "programs";
infoPage.hidden = true;
view.after(infoPage);

document.querySelectorAll("#menu a").forEach(a => {
  if (a.textContent === "About") a.href = "#about";
  if (a.textContent === "Contact") a.href = "#contact";
});

document.body.insertAdjacentHTML("beforeend", `
  <footer class="footer">
    <div><h3>ACLC College Tacloban</h3><p>Enrollment Portal</p></div>
    <div><h3>Programs</h3><a href="#shs">Senior High School</a><a href="#three-year">3-Year Courses</a><a href="#college">College</a></div>
    <div><h3>Quick links</h3><a href="#about">About</a><a href="#admissions">Admissions</a><a href="#track">Track application</a><a href="#contact">Contact</a></div>
    <p class="legal">Student project. Not yet an official ACLC website.</p>
  </footer>`);

function showInfo() {
  const page = INFO[location.hash.slice(1)];
  infoPage.hidden = !page;
  if (!page) return;
  home.hidden = true;
  infoPage.innerHTML = page[1];
  heading.textContent = page[0];
  crumb.innerHTML = `<a href="#">Home</a> » <span>${page[0]}</span>`;
  document.title = `${page[0]} | ACLC College`;
}
window.addEventListener("hashchange", showInfo);
search.addEventListener("keydown", e => { if (e.key === "Enter") showInfo(); });
showInfo();