/* =========================================================
   EDIT YOUR WEBSITE LINKS HERE — KEEP THIS SECTION SEPARATE.
   Replace each example URL with the page/link you create.
   Example: "grade1.html" or "https://yourdomain.com/grade-1/"
   ========================================================= */
const SITE_LINKS = {
  home: "index.html",
  about: "about.html",       // Change to your About Us page URL
  contact: "contact.html",   // Change to your Contact Us page URL
  search: "search.html",     // Search destination page URL (optional)
  grades: {
    1: "grade-1.html",
    2: "grade-2.html",
    3: "grade-3.html",
    4: "grade-4.html",
    5: "grade-5.html",
    6: "grade-6.html",
    7: "grade-7.html",
    8: "grade-8.html",
    9: "grade-9.html",
    10: "grade-10.html",
    11: "grade-11.html",
    12: "grade-12.html",
    13: "grade-13.html"
  },
  whatsapp: "https://wa.me/94XXXXXXXXX", // Replace with your WhatsApp number, country code included
  telegram: "https://t.me/YOUR_CHANNEL"  // Replace with your Telegram username/channel
};

/* =========================================================
   MANUAL CONTENT SECTION — EDIT YOUR VIDEO, UPDATES,
   ANNOUNCEMENTS AND ADVERTISEMENTS HERE.
   VIDEO: use a YouTube EMBED URL, e.g.
   https://www.youtube.com/embed/VIDEO_ID
   ADS: image must be online; add its URL and destination link.
   ========================================================= */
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

/* Render latest updates and announcements from the editable list above. */
function renderInfoCards(items, targetId, emptyMessage) {
  const target = document.getElementById(targetId);
  if (!items.length) {
    const empty = document.createElement("article");
    empty.className = "info-card";
    empty.innerHTML = `<p>${emptyMessage}</p>`;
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

/* Render linked image advertisements. */
const adsGrid = document.getElementById("adsGrid");
if (!MANUAL_CONTENT.advertisements.length) {
  const emptyAd = document.createElement("article");
  emptyAd.className = "info-card";
  emptyAd.innerHTML = "<p>Add advertisement image URLs and destination links in MANUAL CONTENT.</p>";
  adsGrid.appendChild(emptyAd);
} else {
  MANUAL_CONTENT.advertisements.forEach(ad => {
    const link = document.createElement("a");
    link.className = "ad-card";
    link.href = ad.link || "#";
    link.target = "_blank";
    link.rel = "noopener";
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

/* Grade buttons are generated from the links above. Edit labels or URLs here. */
const gradeGrid = document.getElementById("gradeGrid");
for (let grade = 1; grade <= 13; grade++) {
  const link = document.createElement("a");
  link.className = "grade-card";
  link.href = SITE_LINKS.grades[grade] || "#";
  link.innerHTML = `<strong>Grade ${grade}</strong>`;
  link.setAttribute("aria-label", `Open Grade ${grade} page`);
  gradeGrid.appendChild(link);
}

/* Connect navigation buttons to the URLs in SITE_LINKS. */
document.getElementById("homeLink").href = SITE_LINKS.home;
document.getElementById("footerHomeLink").href = SITE_LINKS.home;
document.getElementById("aboutLink").href = SITE_LINKS.about;
document.getElementById("footerAboutLink").href = SITE_LINKS.about;
document.getElementById("contactLink").href = SITE_LINKS.contact;
document.getElementById("footerContactLink").href = SITE_LINKS.contact;
document.getElementById("whatsappButton").href = SITE_LINKS.whatsapp;
document.getElementById("telegramButton").href = SITE_LINKS.telegram;

/* Language switcher: English is the default; Sinhala is available on demand. */
let currentLanguage = "en";
const languageToggle = document.getElementById("languageToggle");
function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-en][data-si]").forEach((element) => {
    element.textContent = element.dataset[language];
  });
  document.querySelectorAll("[data-placeholder-en][data-placeholder-si]").forEach((element) => {
    element.placeholder = element.getAttribute("data-placeholder-" + language);
    element.setAttribute("aria-label", element.placeholder);
  });
  languageToggle.textContent = language === "en" ? "සිංහල" : "English";
  languageToggle.setAttribute("aria-label", language === "en" ? "Switch to Sinhala" : "Switch to English");
}
languageToggle.addEventListener("click", () => setLanguage(currentLanguage === "en" ? "si" : "en"));
setLanguage("en");

/* The homepage search box sends the entered phrase to your search page URL.
   It does not show grade, subject, year, language or resource filters here. */
document.getElementById("siteSearch").addEventListener("submit", function(event) {
  event.preventDefault();
  const query = document.getElementById("searchInput").value.trim();
  if (!query) {
    document.getElementById("searchInput").focus();
    return;
  }
  if (!SITE_LINKS.search || SITE_LINKS.search === "#") {
    alert("Add your search page URL in the SITE_LINKS section of this HTML file.");
    return;
  }
  window.location.href = SITE_LINKS.search + "?q=" + encodeURIComponent(query);
});
