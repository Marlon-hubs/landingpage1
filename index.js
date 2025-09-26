// index.js

// Get elements
const hamburger = document.getElementById('hamburger-btn');
const navLinks = document.getElementById('nav-links');

// Toggle navbar on hamburger click
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  hamburger.classList.toggle('active');
});

// Close navbar when a link is clicked (mobile-friendly)
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    hamburger.classList.remove('active');
  });
});
