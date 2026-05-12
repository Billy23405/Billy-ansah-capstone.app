


 BodyBell Gym  Capstone Website Project

ITD 210 —Capstone Website Project
Student:Billy Ansah  

Live Site

(https://billy23405.github.io/Billy-ansah-capstone.app/)



Project Description
BodyBell Gym is a fictional gym based in Dansoman Sahara, Accra. I built this five-page site to show off the gym's vibe, community, and equipment. I went with a bold black-and-orange color scheme, big typography, and glassmorphism effects to make it feel modern and energetic, rather than just a boring static site. I really wanted visitors to feel the intensity of the gym when they land on the page.

 Technologies Used
- HTML5: Semantic structure where it makes sense (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`).
- CSS3 / Tailwind CSS:Mostly Tailwind via CDN, but I wrote custom CSS for the tricky stuff like the glassmorphism cards, the loading spinner, and the page fade-ins.
- Vanilla JavaScript: Used IntersectionObserver for scroll animations, local storage so the site remembers your dark/light mode choice, and basic DOM stuff for the mobile menu and preloader.
- Google Fonts: Inter (weights 400 through 900).
- Google Maps Embed:Dropped in via iframe for the contact page.

 Features List
 Site-Wide Interactivity
- Dark/Light Mode Toggle:** Saves your pick to `localStorage` so it doesn't reset when you refresh. The button text also changes so you know what you're switching to.
- Page Preloader:** A custom spinning animation that fades out once the page is fully loaded.
- Scroll-Based Animations:** Elements fade and slide up as you scroll down the page using `IntersectionObserver`.
- Sticky Nav with Shadow:The header gets a subtle shadow as soon as you scroll past the hero section so it doesn't blend into the content.
- Back-to-Top Button:** Pops up after you scroll down a bit, clicks you smoothly back to the top.
- Mobile Menu:** Hamburger menu that toggles smoothly on smaller screens.

Page-Specific Highlights
- Home & About:Hero overlays, hover-lift Bento cards, and responsive two column layouts.
- Gallery: A responsive grid where the images zoom slightly when you hover over them.
- Media:I used an HTML5 `<video>` tag for a local video file, a YouTube iframe, and a bright orange "Train With Us" CTA card to break up the layout.
- Contact: A styled form with custom focus rings, plus an embedded Google Map.

 Accessibility & Performance
- Contrast & Focus:** I checked the contrast ratios to make sure text is readable. I also added custom `focus-visible` rings (orange, of course) so you can clearly see where you are if you're tabbing through the site.
- Reduced Motion:** Added a `@media (prefers-reduced-motion: reduce)` query to kill the animations for users who need that.
- ARIA & Semantics:** Added `aria-expanded` to the mobile menu, `sr-only` text where needed, and proper labels on the form inputs.

 Final Reflection

1. What is the strongest part of your final site and why?
I think the strongest part is the overall vibe and the dark mode. The orange and dark slate palette actually feels like a real gym brand. Getting the theme toggle to save to local storage so it remembers you was a big win for me—it makes the site feel way more professional than just flipping a class temporarily.

2. What did you learn about responsive design and interactivity this semester? 
I learned that responsive design isn't just about making columns stack on a phone. You have to tweak padding, font sizes, and how hover states work on touch screens so things don't feel broken. For interactivity, I realized that throwing animations everywhere is annoying. Using `IntersectionObserver` to trigger animations only when you scroll to them feels way more natural and keeps the site from feeling chaotic.

**3. Which piece of feedback changed your approach the most?**  
The feedback about making it an "engaging user experience" instead of a "static homework site" really clicked for me. I stopped just putting text and images on a screen and started focusing on the rhythm of the site. Adding the preloader, the glassmorphism card effects, and the subtle hover transitions gave it life. 

**4. If you had another month, what would you add or refine next?**  
If I had another month, I'd hook the contact form up to a service like Formspree so the messages actually go somewhere. I'd also build a custom JavaScript lightbox for the gallery page so you can click a photo and view it full-screen without leaving the page. Right now, clicking them just opens the image file, which works but isn't the prettiest experience.

 Asset Credits
All images and videos used in this project are properly licensed and credited. 

Photography (Pexels - Free for commercial use):
- Victor Freitas (Barbell/Strength images)
- Ketut Subiyanto (Medicine ball/Coaching image)
- Mike Jones (Muscle portrait)
- RDNE (Smiling gym member)
- Zeal Creative Studios (Cable machine/Bench press images)
- Marcus Chan Media (Black and white strength image)
- Total Shape (Gym equipment layout)
- Abdelilah Hibat Allah (Dumbbell interaction)
- Fire Flintq8 (Community interaction)

 Video
- Local video assets owned/created by me.

Icons & Fonts:
- SVG icons are hand-coded.
- Font: Inter by Rasmus Andersson via Google Fonts (Open Font License).
