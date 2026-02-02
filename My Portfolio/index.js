// Smooth scroll for nav links

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    const offset = 0;
    const bodyRect = document.body.getBoundingClientRect().top;
    const elementRect = target.getBoundingClientRect().top;
    const elementPosition = elementRect - bodyRect;
    const offsetPosition = elementPosition - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  });
});

// Intersection animation
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in-up');
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.project-card').forEach(card => {
  observer.observe(card);
});

// Type animation
const text = "Johan Kazi Akter 💻";
const target = document.getElementById("typed-name");
let index = 0;

function type() {
  if (index < text.length) {
    target.textContent += text.charAt(index);
    index++;
    setTimeout(type, 100);
  }
}
window.addEventListener("DOMContentLoaded", type);

// Animate skills on scroll into view
const skillsSection = document.querySelector('#skills');
const skillBars = document.querySelectorAll('.fill');

const skillObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      skillBars.forEach(bar => {
        bar.style.width = bar.style.width; // trigger transition
      });
    }
  });
}, { threshold: 0.3 });

skillObserver.observe(skillsSection);
