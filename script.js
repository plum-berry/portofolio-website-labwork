const sections = document.querySelectorAll("main section[id]");
const links = document.querySelectorAll(".nav-links a");

function setActive(id) {
  links.forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + id);
  });
}

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) setActive(entry.target.id);
  });
}, {
  rootMargin: "-50% 0px -50% 0px"   // a thin line across the middle of the screen
});

sections.forEach(section => observer.observe(section));