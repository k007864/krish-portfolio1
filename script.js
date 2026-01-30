// Smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Basic form handling (optional)
document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Message sent!'); // Replace with actual form submission logic
});