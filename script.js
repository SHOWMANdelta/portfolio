// ================================================
// script.js — All interactive behaviour goes here
//
// JavaScript = the "brain" of your website.
// HTML is structure, CSS is looks, JS is actions.
//
// KEY CONCEPT: JS waits for HTML to fully load first,
// then runs. That's why <script> is at the BOTTOM of body.
// ================================================


// ================================================
// 1. DOM SELECTION
//
// DOM = Document Object Model
// When HTML loads, the browser creates a tree of objects.
// JS uses this tree to find and manipulate elements.
//
// The main method to grab elements:
//   document.querySelector(selector)  → finds FIRST match
//   document.querySelectorAll(selector) → finds ALL matches
//
// selector works exactly like CSS: '#id', '.class', 'tag'
// ================================================

const navbar    = document.querySelector('#navbar');
const hamburger = document.querySelector('#hamburger');
const mobileNav = document.querySelector('.mobile-nav');

// These are variables holding references to HTML elements.
// const = constant, can't be reassigned.
// let   = can be reassigned later.


// ================================================
// 2. TYPEWRITER EFFECT
//
// This makes "I build things for the [web|future|...]"
// type and delete words like a real typewriter.
// ================================================

const typewriterEl = document.querySelector('#typewriter');
// Get the element where we'll type the words

const words = ['web', 'future', 'users', 'real world'];
// Array = ordered list of values
// words[0] = 'web', words[1] = 'future', etc.

let wordIndex  = 0;  // which word we're currently on
let charIndex  = 0;  // which character in the word
let isDeleting = false; // are we currently deleting?

function typeWriter() {
  // A function = reusable block of code

  const currentWord = words[wordIndex];
  // words[wordIndex] → get current word from array

  if (!isDeleting) {
    // NOT deleting = we are TYPING

    typewriterEl.textContent = currentWord.slice(0, charIndex + 1);
    // .slice(0, n) returns first n characters of a string
    // textContent sets the text inside the element

    charIndex++;
    // charIndex++ same as: charIndex = charIndex + 1

    if (charIndex === currentWord.length) {
      // Finished typing the full word

      isDeleting = true;
      setTimeout(typeWriter, 1500);
      // Wait 1500ms (1.5 seconds), then call typeWriter again
      return;
      // stop here, don't run the code below
    }

  } else {
    // isDeleting = true, so we REMOVE characters

    typewriterEl.textContent = currentWord.slice(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      // Deleted everything, move to next word

      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      // % = modulo (remainder) operator
      // (wordIndex + 1) % 4 cycles: 0→1→2→3→0→1...
      // Never goes out of bounds!
    }
  }

  const speed = isDeleting ? 80 : 130;
  // Ternary operator: condition ? valueIfTrue : valueIfFalse
  // Deleting is faster (80ms) than typing (130ms)

  setTimeout(typeWriter, speed);
  // setTimeout(function, milliseconds)
  // Calls the function after X milliseconds
  // This creates a LOOP: typeWriter keeps calling itself
}

typeWriter(); // Start the typewriter


// ================================================
// 3. NAVBAR SCROLL EFFECT
//
// When user scrolls down, add a shadow to the navbar.
// When at the top, remove the shadow.
// ================================================

window.addEventListener('scroll', function () {
  // addEventListener(event, callback)
  // event = what happens: 'scroll', 'click', 'keydown', etc.
  // callback = function to run when event happens

  if (window.scrollY > 50) {
    // window.scrollY = how many pixels scrolled from top
    navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.5)';
    // .style.property = directly change CSS via JavaScript
  } else {
    navbar.style.boxShadow = 'none';
  }
});


// ================================================
// 4. HAMBURGER MENU (Mobile nav toggle)
//
// When hamburger button is clicked:
//   If menu is hidden → show it
//   If menu is shown  → hide it
// ================================================

hamburger.addEventListener('click', function () {
  mobileNav.classList.toggle('open');
  // .classList = access element's CSS classes
  // .toggle('open') → if 'open' exists, remove it. If not, add it.
  // This is how JS shows/hides things using CSS classes!
});

// Close mobile menu when any link in it is clicked
document.querySelectorAll('.mobile-nav a').forEach(function (link) {
  // .querySelectorAll → returns all matching elements as a list
  // .forEach → run a function for EACH item in the list

  link.addEventListener('click', function () {
    mobileNav.classList.remove('open');
    // Remove 'open' class → hides the menu
  });
});


// ================================================
// 5. SKILL BARS ANIMATION
//
// When the Skills section comes into view,
// animate each skill bar from 0% to its real value.
//
// We use IntersectionObserver for this.
// IntersectionObserver watches when an element
// enters or exits the visible screen area.
// ================================================

const skillFills = document.querySelectorAll('.skill-fill');
// Get ALL skill fill bars

let skillsAnimated = false;
// Flag: run animation only ONCE

function animateSkillBars() {
  if (skillsAnimated) return;
  // If already animated, exit early. Don't animate again.

  skillsAnimated = true;

  skillFills.forEach(function (bar) {
    const targetWidth = bar.getAttribute('data-width');
    // getAttribute reads a custom data attribute from HTML
    // data-width="75" → returns "75" (as a string)

    bar.style.width = targetWidth + '%';
    // Set the CSS width property
    // targetWidth + '%' = "75" + "%" = "75%"
    // CSS transition in style.css smoothly animates from 0% to this value
  });
}

// Create the observer
const skillsSection = document.querySelector('#skills');
const skillsObserver = new IntersectionObserver(
  function (entries) {
    // entries = list of observed elements that changed visibility
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        // isIntersecting = true when element is visible on screen
        animateSkillBars();
      }
    });
  },
  { threshold: 0.2 }
  // threshold: 0.2 = trigger when 20% of element is visible
);

skillsObserver.observe(skillsSection);
// .observe(element) = start watching this element


// ================================================
// 6. SCROLL REVEAL ANIMATION
//
// Elements with class="reveal" start invisible.
// When they scroll into view, add class "visible"
// CSS then animates them fading up into view.
// ================================================

const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // entry.target = the actual element being observed

        revealObserver.unobserve(entry.target);
        // .unobserve() = stop watching this element.
        // No need to watch it anymore after it's visible.
      }
    });
  },
  { threshold: 0.1 }
);

revealElements.forEach(function (el) {
  revealObserver.observe(el);
});


// ================================================
// 7. CONTACT FORM
//
// When form is submitted:
// 1. Prevent page reload (default browser behaviour)
// 2. Get the values user typed
// 3. Validate them
// 4. Show success/error message
// ================================================

const contactForm = document.querySelector('#contact-form');
const submitBtn   = document.querySelector('#submit-btn');
const formStatus  = document.querySelector('#form-status');

if (contactForm) {
  // Safety check: only run if form exists on page

  contactForm.addEventListener('submit', function (event) {
    event.preventDefault();
    // preventDefault() stops the form's DEFAULT behavior.
    // Default: page reloads and sends data to a server URL.
    // We stop that and handle it ourselves with JS.

    // Get what the user typed
    const name    = document.querySelector('#name').value.trim();
    const email   = document.querySelector('#email').value.trim();
    const message = document.querySelector('#message').value.trim();
    // .value = the text inside an input field
    // .trim() removes spaces from start and end

    // --- VALIDATION ---
    if (!name || !email || !message) {
      // !name = true if name is empty string
      showStatus('Please fill in all fields.', 'error');
      return;
      // return stops the function here — don't continue
    }

    if (!isValidEmail(email)) {
      showStatus('Please enter a valid email address.', 'error');
      return;
    }

    // --- SIMULATE SENDING ---
    // (In a real project, you'd use fetch() to send data to a server)
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    // Disable button while "sending" to prevent double-submit

    setTimeout(function () {
      // Simulate a 1.5 second network delay
      showStatus('Message sent! I\'ll get back to you soon. 🎉', 'success');
      // \' = escaped apostrophe inside a string
      contactForm.reset();
      // .reset() clears all form fields
      submitBtn.textContent = 'Send Message →';
      submitBtn.disabled = false;
    }, 1500);
  });
}

// Helper function to show status messages
function showStatus(message, type) {
  // Parameters: message = text to show, type = 'success' or 'error'
  formStatus.textContent = message;
  formStatus.className = 'form-status ' + type;
  // Sets the class to either "form-status success" or "form-status error"
  // CSS then colors it green or red

  // Clear the message after 5 seconds
  setTimeout(function () {
    formStatus.textContent = '';
    formStatus.className = 'form-status';
  }, 5000);
}

// Helper function to check if email is valid
function isValidEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  // This is a Regular Expression (regex) — a pattern to match text
  // Translation: something@something.something
  // Don't worry about memorizing regex — just know it validates email

  return regex.test(email);
  // .test() returns true if email matches the pattern, false if not
}


// ================================================
// 8. SMOOTH ACTIVE NAV HIGHLIGHT
//
// As you scroll, the nav link for the current
// section gets highlighted.
// ================================================

const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', function () {
  let currentSection = '';

  sections.forEach(function (section) {
    const sectionTop = section.offsetTop - 100;
    // offsetTop = distance from top of page to this element
    // -100 = trigger slightly before reaching the section

    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute('id');
      // Get the id of whichever section we've scrolled past
    }
  });

  navLinks.forEach(function (link) {
    link.style.color = '';
    // Reset all links to default color

    if (link.getAttribute('href') === '#' + currentSection) {
      link.style.color = '#64FFDA';
      // Highlight the link matching current section
    }
  });
});


// ================================================
// SUMMARY: WHAT EACH PART DOES
// ================================================
//
//  Concept            What it is
//  ---------          ---------------------------
//  querySelector()    Find an HTML element by CSS selector
//  addEventListener() Listen for user events (click, scroll)
//  classList.add()    Add a CSS class to an element
//  classList.remove() Remove a CSS class
//  classList.toggle() Add if not there, remove if it is
//  style.property     Directly change CSS via JS
//  .value             Get what user typed in an input
//  setTimeout()       Run a function after X milliseconds
//  IntersectionObserver  Watch if an element is on screen
//  event.preventDefault() Stop browser's default action
//
// ================================================
