/*
 SMART CLASSROOM.LK — HOMEPAGE MANUAL EDITING
 Edit the arrays and URLs below to add/remove buttons, ads and posts.
 To remove an item, delete its object (including the comma where needed).
 Use full image URLs, and use a direct .mp4 or .webm URL for the looping video.
*/

const SITE_LINKS = {
  home: "https://www.smartclassroom-lk-com.workers.dev",
  about: "https://about--us.smartclassroom-lk-com.workers.dev",
  contact: "https://contact--us.smartclassroom-lk-com.workers.dev",
  search: "search.html",
  whatsapp: "https://whatsapp.com/channel/0029VbA5Xy23QxS7GDKIEe36", // Replace with your WhatsApp number
  telegram: "https://t.me/smartclassroomlk"  // Replace with your Telegram channel
};

// EDIT GRADE BUTTONS HERE — add, remove, rename or change each link manually.
const GRADES = [
  { title: "Grade 10", link: "grade-10.html" },
  { title: "Grade 11", link: "grade-11.html" },
  { title: "Grade 12", link: "https://grade-12.smartclassroom-lk-com.workers.dev" },
  { title: "Grade 13", link: "https://grade-13.smartclassroom-lk-com.workers.dev" }
];

const MANUAL_CONTENT = {
  // Add a direct video file URL. The video automatically loops.
  featuredVideo: "electric.mp4",

  // ADD / REMOVE ADS: each ad needs a title, image URL and destination link.
  advertisements: [
     { title: "electric", image: "brain-electric.jpg", link: "https://whatsapp.com/channel/0029VbA5Xy23QxS7GDKIEe36" }
  ],
  // Change title and date/time (Sri Lanka local time) for each exam.
  // Format: YYYY-MM-DDTHH:MM:SS
  examCounters: [
    { title: "2027 GCE A/L Examination", date: "2027-08-03T08:00:00" },
    { title: "2027 GCE O/L Examination", date: "2027-12-07T08:00:00" },
    { title: "2027 Grade 5 Scholarship Examination", date: "2027-08-01T09:30:00" }
  ],

  // EDIT RESULT BUTTON TITLES AND LINKS HERE.
  results: [
    { title: "GCE A/L Exam", link: "https://www.doenets.lk/" },
    { title: "GCE O/L Exam", link: "https://www.doenets.lk/" },
    { title: "Scholarship Exam", link: "https://www.doenets.lk/" }
  ],

  // ADD / REMOVE / EDIT posts. Each post has a title, image and link.
  mysteriousWorld: [
    { title: "electric", image: "brain-electric.jpg", link: "https://whatsapp.com/channel/0029VbA5Xy23QxS7GDKIEe36" }
    // { title: "Amazing mysteries", image: "https://example.com/mystery.jpg", link: "https://example.com/article" }
  ],

  mysteriousUniverse: [
       { title: "electric", image: "brain-electric.jpg", link: "https://whatsapp.com/channel/0029VbA5Xy23QxS7GDKIEe36" }
    // { title: "Explore the universe", image: "https://example.com/space.jpg", link: "https://example.com/article" }
  ]
};

function makeLink(url, className, label, openNewTab = false) {
  const link = document.createElement("a");
  link.className = className;
  link.href = url || "#";
  link.textContent = label;
  if (!url || url === "#") {
    link.addEventListener("click", event => event.preventDefault());
    link.setAttribute("aria-disabled", "true");
  }
  if (openNewTab && url && /^https?:\/\//i.test(url)) {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
  return link;
}

function renderVideo() {
  const frame = document.getElementById("featuredVideoFrame");
  if (!frame) return;
  const url = MANUAL_CONTENT.featuredVideo.trim();
  if (!url) return;

  const video = document.createElement("video");
  video.className = "featured-video";
  video.src = url;
  video.controls = true;
  video.autoplay = true;
  video.muted = true; // Browsers generally require mute for autoplay.
  video.loop = true;
  video.playsInline = true;
  video.preload = "metadata";
  video.setAttribute("aria-label", "Featured Smart Classroom video");
  frame.replaceChildren(video);
}

function renderGrades() {
  const target = document.getElementById("gradeGrid");
  if (!target) return;
  GRADES.forEach(grade => {
    const link = makeLink(grade.link, "grade-card", grade.title);
    link.setAttribute("aria-label", `Open ${grade.title}`);
    target.appendChild(link);
  });
}

function renderAds() {
  const target = document.getElementById("adsGrid");
  if (!target) return;
  if (!MANUAL_CONTENT.advertisements.length) {
    target.innerHTML = '<p class="empty-message">Advertisements will appear here.</p>';
    return;
  }
  MANUAL_CONTENT.advertisements.forEach(ad => {
    const link = makeLink(ad.link, "ad-card", "");
    if (ad.link && /^https?:\/\//i.test(ad.link)) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    const image = document.createElement("img");
    image.src = ad.image;
    image.alt = ad.title || "Advertisement";
    image.loading = "lazy";
    const title = document.createElement("span");
    title.textContent = ad.title || "Advertisement";
    link.append(image, title);
    target.appendChild(link);
  });
}

function renderCountdowns() {
  const target = document.getElementById("countdownGrid");
  if (!target) return;
  MANUAL_CONTENT.examCounters.forEach((exam, index) => {
    const card = document.createElement("article");
    card.className = "countdown-card";
    const heading = document.createElement("h3");
    heading.textContent = exam.title;
    const timer = document.createElement("div");
    timer.className = "countdown-values";
    timer.setAttribute("aria-live", "off");
    const units = ["Days", "Hours", "Minutes", "Seconds"];
    const cells = units.map(unit => {
      const cell = document.createElement("div");
      cell.className = "countdown-unit";
      const number = document.createElement("strong");
      number.textContent = "0";
      const caption = document.createElement("span");
      caption.textContent = unit;
      cell.append(number, caption);
      timer.appendChild(cell);
      return number;
    });
    card.append(heading, timer);
    target.appendChild(card);

    const update = () => {
      const remaining = new Date(exam.date).getTime() - Date.now();
      if (!Number.isFinite(remaining)) {
        heading.textContent = `${exam.title} — set a valid date in script.js`;
        cells.forEach(cell => cell.textContent = "--");
        return;
      }
      if (remaining <= 0) {
        cells.forEach(cell => cell.textContent = "0");
        heading.textContent = `${exam.title} — Exam started`;
        return;
      }
      let seconds = Math.floor(remaining / 1000);
      const days = Math.floor(seconds / 86400); seconds %= 86400;
      const hours = Math.floor(seconds / 3600); seconds %= 3600;
      const minutes = Math.floor(seconds / 60);
      const secs = seconds % 60;
      [days, hours, minutes, secs].forEach((value, i) => {
        cells[i].textContent = String(value).padStart(2, "0");
      });
    };
    update();
    window.setInterval(update, 1000);
  });
}

function renderResults() {
  const target = document.getElementById("resultsGrid");
  if (!target) return;
  MANUAL_CONTENT.results.forEach(item => {
    target.appendChild(makeLink(item.link, "result-button", item.title, true));
  });
}

function renderPostSection(items, targetId) {
  const target = document.getElementById(targetId);
  if (!target) return;
  if (!items.length) {
    target.innerHTML = '<p class="empty-message">New posts will appear here soon.</p>';
    return;
  }
  items.forEach(post => {
    const link = makeLink(post.link, "feature-post-card", "");
    if (post.link && /^https?:\/\//i.test(post.link)) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    const image = document.createElement("img");
    image.src = post.image;
    image.alt = post.title || "Featured post";
    image.loading = "lazy";
    const title = document.createElement("span");
    title.textContent = post.title || "Read more";
    link.append(image, title);
    target.appendChild(link);
  });
}

renderVideo();
renderGrades();
renderAds();
renderCountdowns();
renderResults();
renderPostSection(MANUAL_CONTENT.mysteriousWorld, "mysteriousWorldGrid");
renderPostSection(MANUAL_CONTENT.mysteriousUniverse, "mysteriousUniverseGrid");

/* Keep existing header, footer, WhatsApp and Telegram navigation working. */
[
  ["homeLink", SITE_LINKS.home], ["footerHomeLink", SITE_LINKS.home],
  ["aboutLink", SITE_LINKS.about], ["footerAboutLink", SITE_LINKS.about],
  ["contactLink", SITE_LINKS.contact], ["footerContactLink", SITE_LINKS.contact],
  ["whatsappButton", SITE_LINKS.whatsapp], ["telegramButton", SITE_LINKS.telegram]
].forEach(([id, url]) => {
  const element = document.getElementById(id);
  if (element && url) element.href = url;
});

["whatsappButton", "telegramButton"].forEach(id => {
  const element = document.getElementById(id);
  if (element) {
    element.target = "_blank";
    element.rel = "noopener noreferrer";
  }
});

/* Existing English / Sinhala language switcher. */
let currentLanguage = "en";
const languageToggle = document.getElementById("languageToggle");

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-en][data-si]").forEach(element => {
    element.textContent = element.dataset[language];
  });
  document.querySelectorAll("[data-placeholder-en][data-placeholder-si]").forEach(element => {
    element.placeholder = element.getAttribute("data-placeholder-" + language);
    element.setAttribute("aria-label", element.placeholder);
  });
  if (languageToggle) {
    languageToggle.textContent = language === "en" ? "සිංහල" : "English";
    languageToggle.setAttribute("aria-label", language === "en" ? "Switch to Sinhala" : "Switch to English");
  }
}
if (languageToggle) {
  languageToggle.addEventListener("click", () => setLanguage(currentLanguage === "en" ? "si" : "en"));
}
setLanguage("en");

/* Existing site search behaviour. */
const siteSearch = document.getElementById("siteSearch");
if (siteSearch) {
  siteSearch.addEventListener("submit", event => {
    event.preventDefault();
    const input = document.getElementById("searchInput");
    const query = input.value.trim();
    if (!query) { input.focus(); return; }
    if (!SITE_LINKS.search || SITE_LINKS.search === "#") {
      alert("Add your search page URL in SITE_LINKS at the top of script.js.");
      return;
    }
    window.location.href = SITE_LINKS.search + "?q=" + encodeURIComponent(query);
  });
}
