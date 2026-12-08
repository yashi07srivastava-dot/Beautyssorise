/* ============================================================
   script.js
   Handles: category spotlight, FAQ accordion, navbar shadow,
            closing the mobile menu, and scroll reveal effects.
   ============================================================ */

/* --- 1. Category data ---
   Each category has a title, description, and illustrative example items.
   No prices or stock claims - these are generic examples for the showcase. */
const categories = {
  makeup: {
    icon: '\u{1F484}',
    title: 'Makeup Essentials',
    text: 'Everyday makeup basics for a polished, natural look.',
    items: ['Lipstick shades', 'Mascara', 'Eyeliner', 'Basic face makeup']
  },
  bindi: {
    icon: '\u{1F441}',
    title: 'Bindi & Kajal',
    text: 'Classic traditional beauty items that are part of daily routines.',
    items: ['Bindi sets', 'Kumkum', 'Kajal', 'Eye-care essentials']
  },
  bangles: {
    icon: '\u{1F48D}',
    title: 'Bangles & Chudi',
    text: 'Colourful bangles and chudi to match festive and everyday outfits.',
    items: ['Glass-style bangles', 'Chudi sets', 'Bracelets', 'Matching accessories']
  },
  hair: {
    icon: '\u{1F380}',
    title: 'Hair Accessories',
    text: 'Simple hair accessories for neat, stylish everyday hairstyles.',
    items: ['Hairbands', 'Headbands', 'Hair clips', 'Hair pins']
  },
  jewellery: {
    icon: '\u{1F48E}',
    title: 'Fashion Jewellery',
    text: 'Lightweight fashion jewellery to add a finishing touch to any outfit.',
    items: ['Earrings', 'Necklaces', 'Rings', 'Statement accessories']
  },
  skincare: {
    icon: '\u{1F338}',
    title: 'Skincare & Creams',
    text: 'Basic skincare and personal care essentials for daily use.',
    items: ['Face creams', 'Moisturizers', 'Everyday care basics', 'Personal care items']
  }
};

/* --- 2. Category spotlight (Explore Category buttons) --- */

// Grab the spotlight elements once so we don't search the page repeatedly
const spotlightSection = document.getElementById('spotlight');
const spotlightIcon = document.getElementById('spotlightIcon');
const spotlightTitle = document.getElementById('spotlightTitle');
const spotlightText = document.getElementById('spotlightText');
const spotlightList = document.getElementById('spotlightList');

// Fills the spotlight box with the chosen category's information
function showCategory(key) {
  const category = categories[key];
  if (!category) return; // stop if the key does not exist

  spotlightIcon.textContent = category.icon;
  spotlightTitle.textContent = category.title;
  spotlightText.textContent = category.text;

  // Clear old list items, then build new ones
  spotlightList.innerHTML = '';
  category.items.forEach(function (item) {
    const li = document.createElement('li');
    li.textContent = item;
    spotlightList.appendChild(li);
  });
}

// Attach a click listener to every "Explore Category" button
const exploreButtons = document.querySelectorAll('.explore-btn');
exploreButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    const key = button.getAttribute('data-category'); // read the category from the button
    showCategory(key);

    // Scroll smoothly to the spotlight box
    spotlightSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
});

// Show the first category by default when the page loads
showCategory('makeup');

/* --- 3. FAQ accordion --- */
const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(function (question) {
  question.addEventListener('click', function () {
    const faqItem = question.parentElement;       // the wrapping .faq-item div
    const isOpen = faqItem.classList.contains('open');

    // Close every other FAQ first so only one is open at a time
    document.querySelectorAll('.faq-item').forEach(function (item) {
      item.classList.remove('open');
      item.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
    });

    // If it was closed, open it now (if it was open, it stays closed)
    if (!isOpen) {
      faqItem.classList.add('open');
      question.setAttribute('aria-expanded', 'true');
    }
  });
});

/* --- 4. Navbar shadow when scrolling --- */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', function () {
  // Add the "scrolled" class once the user has scrolled more than 50px
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

/* --- 5. Close the mobile menu after clicking a link --- */
const navLinks = document.querySelectorAll('.nav-link-custom');
const mainNav = document.getElementById('mainNav');

navLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    // Only act if the mobile menu is currently open
    if (mainNav.classList.contains('show')) {
      // Bootstrap's Collapse object hides the menu
      const bsCollapse = bootstrap.Collapse.getOrCreateInstance(mainNav);
      bsCollapse.hide();
    }
  });
});

/* --- 6. Scroll reveal animation --- */
// Watches elements with the .reveal class and adds .visible when they enter the screen
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(function (entries, observer) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); // animate only once
    }
  });
}, {
  threshold: 0.15 // trigger when 15% of the element is visible
});

revealElements.forEach(function (element) {
  revealObserver.observe(element);
});