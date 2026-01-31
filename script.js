document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links li');

    // Toggle Navigation
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('nav-active');
        
        // Hamburger Animation (Optional: you can add CSS for this)
        hamburger.classList.toggle('toggle');
    });

    // Close menu when a link is clicked (for mobile)
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('nav-active');
        });
    });
});