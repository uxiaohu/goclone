const sections = document.querySelectorAll(".section");
const navLinks = document.querySelectorAll(".nav a");
const artCards = document.querySelectorAll(".art-card");
const counter = document.getElementById("activeSlide");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        sections.forEach((section) => section.classList.remove("is-active"));
        entry.target.classList.add("is-active");

        navLinks.forEach((link) => link.classList.remove("is-active"));
        const id = entry.target.getAttribute("id");
        const activeLink = document.querySelector(`.nav a[href="#${id}"]`);
        if (activeLink) {
          activeLink.classList.add("is-active");
        }
      }
    });
  },
  { threshold: 0.55 }
);

sections.forEach((section) => observer.observe(section));

const updateActiveCard = (index) => {
  artCards.forEach((card) => card.classList.remove("is-active"));
  artCards[index].classList.add("is-active");
  counter.textContent = String(index + 1);
};

let activeIndex = 0;

const controls = document.querySelectorAll(".control");
controls.forEach((button) => {
  button.addEventListener("click", () => {
    const direction = button.dataset.direction;
    if (direction === "next") {
      activeIndex = (activeIndex + 1) % artCards.length;
    } else {
      activeIndex = (activeIndex - 1 + artCards.length) % artCards.length;
    }
    updateActiveCard(activeIndex);
  });
});

updateActiveCard(activeIndex);
