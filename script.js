const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.classList.toggle("open");
  navLinks.classList.toggle("open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.classList.remove("open");
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const revealTargets = document.querySelectorAll(
  ".quick-grid article, .about-images, .about-copy, .section-heading, .level-card, .admissions-content, .news-grid article, .contact-grid, .mission-card, .academic-detail article, .step-card, .content-copy, .side-panel"
);

revealTargets.forEach((element, index) => {
  element.classList.add("reveal");
  element.style.transitionDelay = `${Math.min(index % 3, 2) * 90}ms`;
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px" });

  revealTargets.forEach((element) => revealObserver.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add("is-visible"));
}

const stories = {
  results: {
    date: "12 August 2026",
    title: "Royal Gem pupils celebrate outstanding results",
    paragraphs: [
      "Pupils at Royal Gem International School marked a successful end to the academic year with excellent results across core subjects. Teachers praised the learners' hard work, curiosity and commitment to steady improvement.",
      "The school also recognised pupils who demonstrated strong leadership, creativity and positive character throughout the term. Families and staff gathered to celebrate the achievements and encourage every learner to set ambitious goals for the year ahead."
    ]
  },
  culture: {
    date: "04 August 2026",
    title: "Our annual cultural day brings learning to life",
    paragraphs: [
      "Our annual cultural day transformed the school into a colourful celebration of Nigerian heritage. Pupils presented traditional attire, music, dance, art and stories that helped them understand the diversity of the communities around them.",
      "The programme gave learners a practical opportunity to build confidence, work as teams and express appreciation for culture while developing respect for people with different traditions and backgrounds."
    ]
  },
  term: {
    date: "28 July 2026",
    title: "New term: a fresh opportunity to excel",
    paragraphs: [
      "Royal Gem International School welcomed pupils and families to the new academic term with renewed enthusiasm. The start-of-term programme introduced learning goals, classroom expectations and opportunities for pupils to explore their interests.",
      "Teachers remain committed to balancing strong academic work with character development, creativity and support. Parents are encouraged to work closely with the school throughout the term so that every child can thrive."
    ]
  }
};

const storyModal = document.querySelector("#storyModal");
const storyDate = document.querySelector("#storyDate");
const storyTitle = document.querySelector("#storyTitle");
const storyText = document.querySelector("#storyText");
let storyTrigger = null;

function openStory(storyKey, trigger) {
  const story = stories[storyKey];
  if (!story || !storyModal) return;

  storyTrigger = trigger;
  storyDate.textContent = story.date;
  storyTitle.textContent = story.title;
  storyText.innerHTML = story.paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join("");
  storyModal.hidden = false;
  document.body.classList.add("story-open");
  storyModal.querySelector(".story-close").focus();
}

function closeStory() {
  if (!storyModal) return;
  storyModal.hidden = true;
  document.body.classList.remove("story-open");
  if (storyTrigger) storyTrigger.focus();
}

document.querySelectorAll("[data-story]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    openStory(link.dataset.story, link);
  });
});

storyModal?.querySelectorAll("[data-close-story]").forEach((element) => {
  element.addEventListener("click", closeStory);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && storyModal && !storyModal.hidden) closeStory();
});

const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const button = form.querySelector("button");
    button.textContent = "Message Sent ✓";
    button.disabled = true;
    form.reset();
  });
}