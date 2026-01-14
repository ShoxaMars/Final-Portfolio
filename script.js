// menu
const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
  navbar.classList.toggle('active');
};

// typed
new Typed('.typed-text', {
  strings: ['Frontend Developer', 'Web Designer'],
  typeSpeed: 100,
  backSpeed: 100,
  loop: true
});

// scroll reveal
ScrollReveal({
  distance:'60px',
  duration:2000,
  delay:200
});

ScrollReveal().reveal('.home-content, .heading',{origin:'top'});
ScrollReveal().reveal('.home-img, .services-box, .project, .contact-form',{origin:'bottom'});
