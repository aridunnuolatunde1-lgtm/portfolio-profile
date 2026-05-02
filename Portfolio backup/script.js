
// 1. Get the elements we need from the HTML
const navToggle = document.getElementById('nav-toggle');
const body = document.body;

// 2. Add an event listener to the toggle button
navToggle.addEventListener('click', () => {
    // 3. Toggle the 'nav-open' class on the body
    // This class controls the visibility of the menu via CSS
    body.classList.toggle('nav-open');
});

// Optional: Close the menu when a link is clicked
const navLinks = document.querySelectorAll('.nav__link');

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        // Remove the class to hide the menu
        body.classList.remove('nav-open');
    });
});