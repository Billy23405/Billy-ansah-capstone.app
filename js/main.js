
/* Main interface interactions for BodyBell */

// Grab the root HTML element so we can toggle dark mode on it
const html = document.documentElement;
// The light/dark mode switch button
const themeToggle = document.getElementById('theme-toggle');
// The hamburger button for mobile
const mobileToggle = document.getElementById('mobile-toggle');
// The dropdown mobile menu itself
const mobileMenu = document.getElementById('mobile-menu');
// The scroll-to-top floating button
const backToTop = document.getElementById('back-to-top');
// The fixed navigation bar at the top
const siteHeader = document.getElementById('site-header');
// The loading spinner overlay
const preloader = document.getElementById('preloader');

// Check what theme the user picked last time
const savedTheme = window.localStorage.getItem('theme');
// If they chose light, turn off dark mode; otherwise, make sure dark mode is on
if (savedTheme === 'light') {
    html.classList.remove('dark');
} else {
    html.classList.add('dark');
}

// Updates the button text so it always shows the opposite of the current mode
function updateThemeButton() {
    if (html.classList.contains('dark')) {
        themeToggle.textContent = 'Light mode';
    } else {
        themeToggle.textContent = 'Dark mode';
    }
}

// Run it once on load to set the right text
updateThemeButton();

// When the theme button is clicked...
themeToggle.addEventListener('click', () => {
    // Flip the dark mode class
    html.classList.toggle('dark');
    // Figure out which mode we just switched to
    const currentMode = html.classList.contains('dark') ? 'dark' : 'light';
    // Save that choice for their next visit
    window.localStorage.setItem('theme', currentMode);
    // Update the button label again
    updateThemeButton();
});

// Open and close the mobile menu
mobileToggle.addEventListener('click', () => {
    // Toggle the menu visibility and track if it's open
    const isOpen = mobileMenu.classList.toggle('hidden');
    // Update accessibility attributes for screen readers
    mobileToggle.setAttribute('aria-expanded', String(!isOpen));
});

// Auto-close the menu when a link inside is clicked
mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
        // Hide the menu
        mobileMenu.classList.add('hidden');
        // Tell screen readers the menu is closed
        mobileToggle.setAttribute('aria-expanded', 'false');
    });
});

// Highlight the link for the page the user is currently on
const currentFile = window.location.pathname.split('/').pop() || 'index.html';
// Grab all the navigation links
const navLinks = document.querySelectorAll('.nav-link');
// Check each link
navLinks.forEach((link) => {
    // If the link matches the current page, add the active styling class
    if (link.getAttribute('href') === currentFile) {
        link.classList.add('active-link');
    }
});

// Find all elements supposed to animate in on scroll
const animatedItems = document.querySelectorAll('.animate-on-scroll');
// If the browser supports IntersectionObserver and we have items to animate...
if ('IntersectionObserver' in window && animatedItems.length > 0) {
    // Create a new observer that watches elements
    const observer = new IntersectionObserver((entries, obs) => {
        // Check each watched element
        entries.forEach((entry) => {
            // If it's visible on screen, trigger the animation class
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Stop watching it so the animation only plays once
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 }); // Trigger when 20% of the item is visible
    
    // Start watching all the elements
    animatedItems.forEach((el) => observer.observe(el));
} else {
    // Fallback for older browsers: just show them all immediately
    animatedItems.forEach((el) => el.classList.add('is-visible'));
}

// Make the header look elevated and show the back-to-top button when scrolling down
window.addEventListener('scroll', () => {
    // Check if they've scrolled down more than a tiny bit
    const offset = window.scrollY > 24;
    // Add a shadow to the header if scrolled
    siteHeader.classList.toggle('shadow-xl', offset);
    // Tweak the shadow color for dark mode
    siteHeader.classList.toggle('dark:shadow-black/30', offset);
    // Show the back-to-top button if they've scrolled way down
    backToTop.classList.toggle('hidden', window.scrollY < 340);
});

// When the back-to-top button is clicked, smoothly scroll back to the top
backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// When the whole page finishes loading...
window.addEventListener('load', () => {
    // If the loading spinner exists...
    if (preloader) {
        // Fade it out
        preloader.classList.add('opacity-0');
        // Then completely remove it from the page after the fade finishes
        setTimeout(() => {
            preloader.remove();
        }, 400);
    }
});
