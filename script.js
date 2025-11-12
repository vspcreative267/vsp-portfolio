// --- Scroll and Navigation Logic ---
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    // 1. Highlight Active Nav Link
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150; // Adjusted offset for better visibility
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
        }
    });

    // 2. Sticky Header
    let header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY > 100);

    // 3. Scroll Reveal Animation (Fade in as element appears)
    // Note: The 'show-animate' class is added to the section to trigger a fade-in (defined in CSS).
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop;
        let height = sec.offsetHeight;

        if (top >= offset - 300 && top < offset + height) {
             sec.classList.add('show-animate');
        }
    });
};


// --- Typing Animation (Letter-by-letter effect) ---

const textElement = document.querySelector('.text-animate h3');
const phrases = ["Graphic Designer", "Brand Strategist", "Visual Communicator"];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeWriter() {
    const currentPhrase = phrases[phraseIndex];
    let displayText = currentPhrase.substring(0, charIndex);
    
    // Update the HTML element
    textElement.textContent = displayText;

    if (!isDeleting && charIndex < currentPhrase.length) {
        // Typing forward
        charIndex++;
        setTimeout(typeWriter, 100); // Typing speed in milliseconds
    } else if (isDeleting && charIndex > 0) {
        // Deleting backward
        charIndex--;
        setTimeout(typeWriter, 50); // Deleting speed
    } else if (charIndex === currentPhrase.length) {
        // Pause after typing, then start deleting
        isDeleting = true;
        setTimeout(typeWriter, 1500); // Pause time
    } else if (charIndex === 0 && isDeleting) {
        // Finished deleting, move to next phrase, start typing
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(typeWriter, 500); // Pause between phrases
    }
}

// Start the typing effect when the page loads
window.onload = function() {
    typeWriter();
};