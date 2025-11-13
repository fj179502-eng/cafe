document.addEventListener('DOMContentLoaded', function() {
  const toggleMenu = document.getElementById('toggle-menu');
  const navMenu = document.getElementById('nav-menu');
  const bars = toggleMenu.querySelectorAll('.bar');
  
  toggleMenu.addEventListener('click', function() {
    navMenu.classList.toggle('active');
    
    if (navMenu.classList.contains('active')) {
      bars[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      bars[1].style.opacity = '0';
      bars[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
    } else {
      bars[0].style.transform = 'none';
      bars[1].style.opacity = '1';
      bars[2].style.transform = 'none';
    }
  });
  
  const navLinks = document.querySelectorAll('.navigation a');
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      navMenu.classList.remove('active');
      bars[0].style.transform = 'none';
      bars[1].style.opacity = '1';
      bars[2].style.transform = 'none';
    });
  });
});

