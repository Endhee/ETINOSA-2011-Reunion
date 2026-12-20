// Smooth navigation is handled by CSS. This script marks the current section.
const sections = document.querySelectorAll('main section[id]');
const links = document.querySelectorAll('.topbar nav a');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      links.forEach(link => link.classList.toggle(
        'active', link.getAttribute('href') === '#' + entry.target.id
      ));
    }
  });
}, { threshold: 0.4 });
sections.forEach(section => observer.observe(section));
