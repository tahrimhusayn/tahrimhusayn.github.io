const cases = { pugc: { title: "PUGC AI Smart Assistant", sub: "Full-Stack SaaS · Node.js · Rasa NLP · Gemini · Groq · SQL Server · Docker", gh: "https://github.com/tahrimhusayn/pugc-smart-assistant-showcase", sections: [{ l: "Problem", t: "PUGC students had no centralised way to get instant answers about admissions, courses, events, or generate official forms. Staff were overwhelmed with repetitive queries." }, { l: "My Approach", t: "Built a <strong>full-stack SaaS platform</strong> combining a Rasa NLP chatbot with Gemini and Groq LLM fallback for queries outside the training data. Designed a modular backend so features (forms, email, analytics) could be added independently." }, { l: "Tech Decisions", t: "<strong>Rasa NLP</strong> for domain-specific intent handling — cheaper and more controllable than pure LLM for campus FAQs. <strong>Groq API</strong> chosen as LLM fallback for its speed. <strong>Docker</strong> for environment consistency. <strong>JWT + RBAC</strong> for secure role separation." }, { l: "Key Challenges", t: "Integrating Rasa with the Node.js backend required custom middleware. Keeping chat context across LLM fallback and Rasa without losing conversation state was the trickiest part." }, { l: "What I Built", t: "Frontend, backend REST API, auth system (JWT + bcrypt), email pipeline (Nodemailer), automated form generation, PDF export, Docker deployment setup, and system integration." }, { l: "Stack", t: "" }], tags: ["Node.js", "Express.js", "Rasa NLP", "Gemini API", "Groq API", "SQL Server", "Docker", "JWT", "Nodemailer"] }, asl: { title: "ASL Sign Language Classifier", sub: "Deep Learning · Python · TensorFlow · CNN · OpenCV", gh: "https://github.com/tahrimhusayn/asl-sign-language-classifier", sections: [{ l: "Problem", t: "ASL recognition is hard — hand gestures are visually similar across letters, and real-world lighting and angle variation makes generalisation difficult." }, { l: "My Approach", t: "Trained a <strong>CNN</strong> on 87,000+ labeled ASL hand gesture images using a layered architecture (Conv → MaxPool → Flatten → Dense → Softmax) for alphabet classification." }, { l: "Tech Decisions", t: "<strong>TensorFlow/Keras</strong> for the model. <strong>OpenCV</strong> for preprocessing — normalising image size and colour space before feeding into the model." }, { l: "Key Challenges", t: "The model showed overfitting — identified through training vs validation accuracy divergence. Documented dropout regularisation and data augmentation as the correct improvement path." }, { l: "Stack", t: "" }], tags: ["Python", "TensorFlow", "Keras", "CNN", "OpenCV", "NumPy", "Matplotlib", "Scikit-learn", "Jupyter Notebook"] }, food: { title: "Food App — ASP.NET Core E-Commerce", sub: "Full-Stack Web · C# · ASP.NET Core MVC · EF Core · SQL Server", gh: "https://github.com/tahrimhusayn/food-app-aspnet-core-mvc-ecommerce-system", sections: [{ l: "Problem", t: "Build a real-world e-commerce system with multiple user roles, each with different access levels and dashboards — a common pattern in production applications." }, { l: "My Approach", t: "Used <strong>ASP.NET Core MVC</strong> with three distinct roles (Admin, Seller, Customer) each with their own controller logic and view layer. Code-first EF Core so the schema evolved with the feature set." }, { l: "Tech Decisions", t: "<strong>ASP.NET Identity</strong> for auth — battle-tested, integrates natively with role-based authorisation. <strong>EF Core code-first migrations</strong> to keep the schema in version control. <strong>Bootstrap 5</strong> for responsive UI." }, { l: "Key Challenges", t: "Designing the cart system to persist across sessions while keeping the data model clean. EF Core cascading delete rules for orders without data integrity issues." }, { l: "Stack", t: "" }], tags: ["C#", "ASP.NET Core MVC", "Entity Framework Core", "SQL Server", "ASP.NET Identity", "Bootstrap 5", "Razor Views"] }, artisan: { title: "Artisan Alley — Flutter Marketplace", sub: "Mobile · Flutter · Dart · Material UI", gh: "https://github.com/tahrimhusayn/artisan-alley-marketplace-app", sections: [{ l: "Overview", t: "Complete cross-platform mobile marketplace — from product discovery to checkout — built in Flutter as my first mobile framework." }, { l: "Key Features", t: "Featured products, category browsing (vases, bowls, mugs, baskets, journals), product detail with ratings and feedback, cart with remove/clear, full checkout form, and user profile with logout." }, { l: "Tech Decisions", t: "<strong>Flutter</strong> for single codebase across iOS and Android. <strong>Material UI</strong> components for consistency. Custom widgets for product cards, rating display, and category browser." }, { l: "Stack", t: "" }], tags: ["Flutter", "Dart", "Material UI", "Custom Widgets", "State Management"] }, tour: { title: "C# Tour Management System", sub: "Full-Stack Web · ASP.NET MVC · Entity Framework · SQL Server", gh: "https://github.com/tahrimhusayn/csharp-tour-management-system", sections: [{ l: "Overview", t: "Role-based travel booking platform where Admins, Managers, and Customers each have distinct capabilities and access levels." }, { l: "My Approach", t: "Three separate dashboards with <strong>ASP.NET MVC</strong>, each role protected by session-based authorisation. Tours managed through CRUD interface, customers book via cart-to-checkout." }, { l: "Stack", t: "" }], tags: ["C#", "ASP.NET MVC", "Entity Framework", "SQL Server", "Bootstrap", "Session Auth"] }, smartbot: { title: "PUGC SmartBot Prototype", sub: "Front-End Prototype · HTML/CSS/JS · Google Maps API", gh: "https://github.com/tahrimhusayn/prototype_1", sections: [{ l: "Purpose", t: "A fully functional front-end prototype to validate the PUGC SmartBot UI/UX before backend development — allowing stakeholders to interact with every user flow without a live server." }, { l: "What's Included", t: "Public landing pages, Sign In/Sign Up/Forgot Password, Student Dashboard, Admin Dashboard (FAQs, Events, Feedback), full Chatbot UI with premium feature gating, and Subscription checkout." }, { l: "Tech Decisions", t: "<strong>Vanilla JS only</strong> — no frameworks, keeping the prototype lightweight. <strong>localStorage</strong> for client-side data persistence. Role-based redirect logic in JS." }, { l: "Stack", t: "" }], tags: ["HTML5", "CSS3", "Vanilla JS", "Google Maps Embed API", "localStorage"] }, fluttertravel: { title: "Flutter Travel Booking App", sub: "Mobile · Flutter · Dart · Material UI", gh: "https://github.com/tahrimhusayn/flutter-travel-booking-app", sections: [{ l: "Overview", t: "Cross-platform travel booking mobile app with dynamic home page featuring auto-changing inspirational quotes, destination browsing, and complete booking flow." }, { l: "Key Features", t: "Auto-rotating travel quotes, tour listing with detail pages, cart management (add/clear/checkout), feedback system, and clean Material UI design." }, { l: "Stack", t: "" }], tags: ["Flutter", "Dart", "Material UI", "Stateful Widgets", "Timer Animation"] }, travel: { title: "Travel & Tourism Website", sub: "Front-End · HTML5 · CSS3 · Vanilla JS", gh: "https://github.com/tahrimhusayn/responsive-travel-booking-website", sections: [{ l: "Overview", t: "Complete 9-page responsive travel website built entirely with vanilla HTML, CSS, and JavaScript — no frameworks, no dependencies." }, { l: "Pages", t: "Home, About, Contact, Gallery, Destinations, Tour Details, Booking, Cart, Login, and Signup — a comprehensive multi-page structure." }, { l: "What it Demonstrates", t: "Strong foundation in pure web fundamentals: semantic HTML, CSS layout (flexbox/grid), responsive design, and JavaScript DOM manipulation — the base before moving to frameworks." }, { l: "Stack", t: "" }], tags: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "localStorage", "Form Validation"] } };

function openModal(key) { const d = cases[key]; if (!d) return; document.getElementById('modalTitle').textContent = d.title; document.getElementById('modalSub').textContent = d.sub; document.getElementById('modalGhLink').href = d.gh; const body = document.getElementById('modalBody'); body.innerHTML = ''; d.sections.forEach(s => { const sec = document.createElement('div'); sec.style.marginBottom = '1rem'; if (s.l === 'Stack') { const lb = document.createElement('div'); lb.className = 'cs-label'; lb.textContent = 'Tech Stack'; const tags = document.createElement('div'); tags.className = 'cs-tags'; d.tags.forEach(t => { const sp = document.createElement('span'); sp.className = 'cs-tag'; sp.textContent = t; tags.appendChild(sp); }); sec.appendChild(lb); sec.appendChild(tags); } else { sec.innerHTML = `<div class="cs-label">${s.l}</div><div class="cs-text">${s.t}</div>`; } body.appendChild(sec); }); document.getElementById('modalBg').classList.add('open'); document.body.style.overflow = 'hidden'; }
function closeModal() { document.getElementById('modalBg').classList.remove('open'); document.body.style.overflow = ''; }
function handleBgClick(e) { if (e.target === document.getElementById('modalBg')) closeModal(); }
function switchTab(idx, tab) { const ss = document.getElementById('ss' + idx); const gif = document.getElementById('gif' + idx); const tabs = document.getElementById('prev' + idx).querySelectorAll('.ptab'); if (tab === 'ss') { ss.style.display = ''; gif.style.display = 'none'; tabs[0].classList.add('active'); tabs[1].classList.remove('active'); } else { ss.style.display = 'none'; gif.style.display = ''; tabs[0].classList.remove('active'); tabs[1].classList.add('active'); } }
function openSS(name) { document.getElementById('ssTitle').textContent = 'Add Screenshot: ' + name; document.getElementById('ssBg').classList.add('open'); document.body.style.overflow = 'hidden'; }
function closeSS() { document.getElementById('ssBg').classList.remove('open'); document.body.style.overflow = ''; }
function filterProj(cat, btn) { document.querySelectorAll('.filt-btn').forEach(b => b.classList.remove('active')); btn.classList.add('active'); document.querySelectorAll('.project-card').forEach(c => { const cats = c.dataset.cat || ''; if (cat === 'all' || cats.includes(cat)) { c.removeAttribute('data-hidden'); } else { c.setAttribute('data-hidden', '1'); } }); }
function toggleTheme() { document.body.classList.toggle('light-mode'); const isLight = document.body.classList.contains('light-mode'); document.getElementById('themeLabel').textContent = isLight ? 'Dark' : 'Light'; const icon = document.getElementById('themeIcon'); if (isLight) { icon.innerHTML = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>'; } else { icon.innerHTML = '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>'; } }
const roles = ['Full-Stack Developer', 'AI Enthusiast', 'Software Developer', 'Flutter Developer', 'IT Graduate @ PUGC'];
let ri = 0, ci = 0, del = false; const el = document.getElementById('typed');
function type() { const w = roles[ri]; if (!del) { el.textContent = w.slice(0, ci + 1); ci++; if (ci === w.length) { del = true; setTimeout(type, 1900); return; } } else { el.textContent = w.slice(0, ci - 1); ci--; if (ci === 0) { del = false; ri = (ri + 1) % roles.length; } } setTimeout(type, del ? 50 : 85); }
type();
const obs = new IntersectionObserver(es => { es.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }); }, { threshold: 0.08 });
document.querySelectorAll('.reveal').forEach(e => obs.observe(e));
async function sendMsg() {
  const name = document.getElementById('cName').value.trim();
  const email = document.getElementById('cEmail').value.trim();
  const msg = document.getElementById('cMsg').value.trim();
  const status = document.getElementById('email-status');
  const btn = document.querySelector('.email-form button');

  if (!name || !email || !msg) {
    status.style.color = '#ef4444';
    status.textContent = 'Please fill in all fields.';
    return;
  }
  if (!email.includes('@')) {
    status.style.color = '#ef4444';
    status.textContent = 'Please enter a valid email.';
    return;
  }

  // Disable button and show loading state
  if (btn) btn.disabled = true;
  status.style.color = 'var(--muted)';
  status.textContent = 'Sending message...';

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        access_key: "651a4913-8cf0-4bd4-93fd-b7d64c7ef421", // <-- 🔴 PASTE YOUR WEB3FORMS ACCESS KEY HERE
        name: name,
        email: email,
        message: msg
      })
    });

    const result = await response.json();
    if (response.status === 200) {
      status.style.color = '#10b981';
      status.textContent = 'Message sent successfully!';
      document.getElementById('cName').value = '';
      document.getElementById('cEmail').value = '';
      document.getElementById('cMsg').value = '';
    } else {
      status.style.color = '#ef4444';
      status.textContent = result.message || 'Something went wrong!';
    }
  } catch (error) {
    status.style.color = '#ef4444';
    status.textContent = 'Failed to send message. Please try again.';
  } finally {
    if (btn) btn.disabled = false;
  }
}

// Mobile Menu Toggle
function toggleMobileMenu() {
  const nav = document.querySelector('.nav-links');
  nav.classList.toggle('mobile-open');
}

// Close menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelector('.nav-links').classList.remove('mobile-open');
  });
});

// --- Lightbox Gallery Logic ---
const galleryData = {
  pugc: [
    'screenshots/pugc-1.png',
    'screenshots/pugc-2.png',
    'screenshots/pugc-3.png',
    'screenshots/pugc-4.png',
    'screenshots/pugc-5.png',
    'screenshots/pugc-6.png',
    'screenshots/pugc-7.png',
    'screenshots/pugc-8.png',
    'screenshots/pugc-9.png',
    'screenshots/pugc-10.png'
  ],
  asl: [
    'screenshots/asl-1.png',
    'screenshots/asl-2.png',
    'screenshots/asl-3.png',
    'screenshots/asl-4.png'
  ],
  foodapp: [
    'screenshots/food-1.png',
    'screenshots/food-2.png',
    'screenshots/food-3.png',
    'screenshots/food-4.png',
    'screenshots/food-5.png',
    'screenshots/food-6.png',
    'screenshots/food-7.png',
    'screenshots/food-8.png',
    'screenshots/food-9.png',
    'screenshots/food-10.png'
  ],
  artisan: [
    'screenshots/artisian-1.png',
    'screenshots/artisian-2.png',
    'screenshots/artisian-3.png',
    'screenshots/artisian-4.png',
    'screenshots/artisian-5.png',
    'screenshots/artisian-6.png',
    'screenshots/artisian-7.png',
    'screenshots/artisian-8.png'
  ],
  tour: [
    'screenshots/tour-1.png',
    'screenshots/tour-2.png',
    'screenshots/tour-3.png',
    'screenshots/tour-4.png',
    'screenshots/tour-5.png',
    'screenshots/tour-6.png',
    'screenshots/tour-7.png',
    'screenshots/tour-8.png',
    'screenshots/tour-9.png',
    'screenshots/tour-10.png',
    'screenshots/tour-11.png',
    'screenshots/tour-12.png'
  ],
  smartbot: [
    'screenshots/pro-1.png',
    'screenshots/pro-2.png',
    'screenshots/pro-3.png',
    'screenshots/pro-4.png',
    'screenshots/pro-5.png',
    'screenshots/pro-6.png',
    'screenshots/pro-7.png',
    'screenshots/pro-8.png',
    'screenshots/pro-9.png',
    'screenshots/pro-10.png',
    'screenshots/pro-11.png'
  ],
  fluttertravel: [
    'screenshots/flutter-1.png',
    'screenshots/flutter-2.png',
    'screenshots/flutter-3.png',
    'screenshots/flutter-4.png',
    'screenshots/flutter-5.png',
    'screenshots/flutter-6.png',
    'screenshots/flutter-7.png'
  ],
  travel: [
    'screenshots/travel-1.png',
    'screenshots/travel-2.png',
    'screenshots/travel-3.png',
    'screenshots/travel-4.png',
    'screenshots/travel-5.png',
    'screenshots/travel-6.png',
    'screenshots/travel-7.png',
    'screenshots/travel-8.png',
    'screenshots/travel-9.png'
  ]
};

let currentGalleryObj = [];
let currentGalleryIdx = 0;

function openGallery(projectId) {
  if (!galleryData[projectId]) return;
  currentGalleryObj = galleryData[projectId];
  currentGalleryIdx = 0;

  document.getElementById('galleryModal').classList.add('show');
  updateGalleryUI();

  // Prevent body scroll
  document.body.style.overflow = 'hidden';
}

function closeGallery() {
  document.getElementById('galleryModal').classList.remove('show');
  document.body.style.overflow = 'auto';
}

function changeGalleryImage(step) {
  currentGalleryIdx += step;
  if (currentGalleryIdx < 0) currentGalleryIdx = currentGalleryObj.length - 1;
  if (currentGalleryIdx >= currentGalleryObj.length) currentGalleryIdx = 0;
  updateGalleryUI();
}

function updateGalleryUI() {
  const imgEl = document.getElementById('galleryImg');
  const countEl = document.getElementById('galleryCounter');

  imgEl.src = currentGalleryObj[currentGalleryIdx];
  countEl.textContent = `${currentGalleryIdx + 1} / ${currentGalleryObj.length}`;
}

// Keyboard support for gallery
document.addEventListener('keydown', (e) => {
  if (!document.getElementById('galleryModal').classList.contains('show')) return;
  if (e.key === 'Escape') closeGallery();
  if (e.key === 'ArrowRight') changeGalleryImage(1);
  if (e.key === 'ArrowLeft') changeGalleryImage(-1);
});
