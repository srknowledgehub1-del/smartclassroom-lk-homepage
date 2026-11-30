/* =========================================================
   WEBSITE LINKS — EDIT THE URLS IN THIS SECTION.
   Create the grade HTML pages in your GitHub repository.
   WhatsApp number: country code included, no +, spaces or dashes.
   Telegram: your channel/group username.
   ========================================================= */
const SITE_LINKS = {
  home: "index.html",
  about: "about.html",
  contact: "contact.html",
  search: "search.html",
  grades: {
    1: "grade-1.html", 2: "grade-2.html", 3: "grade-3.html",
    4: "grade-4.html", 5: "grade-5.html", 6: "grade-6.html",
    7: "grade-7.html", 8: "grade-8.html", 9: "grade-9.html",
    10: "grade-10.html", 11: "grade-11.html",
    12: "https://grade-12.smartclassroom-lk-com.workers.dev", 13: "https://grade13.smartclassroom-lk-com.workers.dev"
  },

  // IMPORTANT: replace these with your real WhatsApp number and Telegram username.
  whatsapp: "https://whatsapp.com/channel/0029VbA5Xy23QxS7GDKIEe36",
  telegram: "https://t.me/smartclassroomlk"
};

/* EDITABLE HOMEPAGE CONTENT */
const MANUAL_CONTENT = {
  latestUpdates: [
    // { title: "New learning resources", text: "New materials have been added.", link: "updates.html" }
  ],
  announcements: [
    // { title: "Welcome to Smart Classroom.lk", text: "Important news for students.", link: "announcements.html" }
  ],
  advertisements: [
    // { title: "Advertisement 1", image: "https://example.com/ad-image.jpg", link: "https://example.com" }
  ]
};

function renderInfoCards(items, targetId, emptyMessage) {
  const target = document.getElementById(targetId);
  if (!target) return;

  if (!items.length) {
    const empty = document.createElement("article");
    empty.className = "info-card";
    const paragraph = document.createElement("p");
    paragraph.textContent = emptyMessage;
    empty.appendChild(paragraph);
    target.appendChild(empty);
    return;
  }

  items.forEach(item => {
    const card = document.createElement("article");
    card.className = "info-card";
    const title = document.createElement("h3");
    title.textContent = item.title || "";
    const paragraph = document.createElement("p");
    paragraph.textContent = item.text || "";
    card.append(title, paragraph);

    if (item.link) {
      const link = document.createElement("a");
      link.href = item.link;
      link.textContent = "Read more";
      card.appendChild(link);
    }
    target.appendChild(card);
  });
}

renderInfoCards(MANUAL_CONTENT.latestUpdates, "updatesGrid", "Latest updates will appear here.");
renderInfoCards(MANUAL_CONTENT.announcements, "announcementsGrid", "Announcements will appear here.");

/* LINKED ADVERTISEMENT CARDS */
const adsGrid = document.getElementById("adsGrid");
if (adsGrid) {
  if (!MANUAL_CONTENT.advertisements.length) {
    const emptyAd = document.createElement("article");
    emptyAd.className = "info-card";
    const paragraph = document.createElement("p");
    paragraph.textContent = "Add advertisement image URLs and destination links in the MANUAL_CONTENT section of script.js.";
    emptyAd.appendChild(paragraph);
    adsGrid.appendChild(emptyAd);
  } else {
    MANUAL_CONTENT.advertisements.forEach(ad => {
      const link = document.createElement("a");
      link.className = "ad-card";
      link.href = ad.link || "#";
      if (/^https?:\/\//i.test(link.href)) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      const image = document.createElement("img");
      image.src = ad.image;
      image.alt = ad.title || "Advertisement";
      image.loading = "lazy";
      const caption = document.createElement("span");
      caption.textContent = ad.title || "Advertisement";
      link.append(image, caption);
      adsGrid.appendChild(link);
    });
  }
}

/* GRADE BUTTONS: Grade 1–13 each opens its own page */
const gradeGrid = document.getElementById("gradeGrid");
if (gradeGrid) {
  for (let grade = 1; grade <= 13; grade++) {
    const link = document.createElement("a");
    link.className = "grade-card";
    link.href = SITE_LINKS.grades[grade] || "#";
    link.innerHTML = `<strong>Grade ${grade}</strong>`;
    link.setAttribute("aria-label", `Open Grade ${grade} page`);
    gradeGrid.appendChild(link);
  }
}

/* HEADER, FOOTER, WHATSAPP AND TELEGRAM LINKS */
const linkAssignments = [
  ["homeLink", SITE_LINKS.home],
  ["footerHomeLink", SITE_LINKS.home],
  ["aboutLink", SITE_LINKS.about],
  ["footerAboutLink", SITE_LINKS.about],
  ["contactLink", SITE_LINKS.contact],
  ["footerContactLink", SITE_LINKS.contact],
  ["whatsappButton", SITE_LINKS.whatsapp],
  ["telegramButton", SITE_LINKS.telegram]
];

linkAssignments.forEach(([id, url]) => {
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

/* LANGUAGE SWITCHER */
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
  languageToggle.addEventListener("click", () => {
    setLanguage(currentLanguage === "en" ? "si" : "en");
  });
}
setLanguage("en");

/* SEARCH BUTTON */
const siteSearch = document.getElementById("siteSearch");
if (siteSearch) {
  siteSearch.addEventListener("submit", event => {
    event.preventDefault();
    const query = document.getElementById("searchInput").value.trim();

    if (!query) {
      document.getElementById("searchInput").focus();
      return;
    }

    if (!SITE_LINKS.search || SITE_LINKS.search === "#") {
      alert("Add your search page URL in SITE_LINKS at the top of script.js.");
      return;
    }

    window.location.href = SITE_LINKS.search + "?q=" + encodeURIComponent(query);
  });
}
