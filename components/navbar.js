/**
 * Vacation Valet - Shared Navbar Component
 * Injects the navbar HTML and initializes toggle behaviour.
 * Usage: <script src="components/navbar.js" defer></script>
 */

(function () {
  /* ---- Detect current page for active-link highlighting ---- */
  const page = location.pathname.split('/').pop() || 'index.html';

  const isActive = (href) => {
    if (href === 'index.html' && (page === '' || page === 'index.html')) return true;
    return href === page;
  };

  const navItems = [
    { label: 'Home',        href: 'index.html'        },
    { label: 'About',       href: 'about.html'        },
    { label: 'Packages',    href: 'packages.html'     },
    { label: 'How It Works',href: 'how-it-works.html' },
    { label: 'Resources',   href: 'resources.html'    },
    { label: 'Contact',     href: 'contact.html'      },
  ];

  const linksHTML = navItems
    .map(
      (item) =>
        `<li><a href="${item.href}" class="${isActive(item.href) ? 'active' : ''}">${item.label}</a></li>`
    )
    .join('\n          ');

  const html = `
  <nav class="navbar" id="navbar">
    <div class="ag-container navbar__inner">
      <a href="index.html" class="navbar__logo">Vacation<span>Valet</span></a>

      <ul class="navbar__links" id="navLinks">
        <button class="navbar__close" id="navClose" aria-label="Close navigation">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
        ${linksHTML}
      </ul>

      <a href="contact.html" class="ag-button navbar__cta navbar__cta-desktop" id="nav-cta">Get Started</a>

      <button class="navbar__toggle" id="navToggle" aria-label="Toggle navigation">
        <span></span><span></span><span></span>
      </button>
    </div>
  </nav>`;

  /* ---- Inject ---- */
  document.body.insertAdjacentHTML('afterbegin', html);

  /* ---- Mobile toggle ---- */
  const navToggle = document.getElementById('navToggle');
  const navClose = document.getElementById('navClose');
  const navLinks = document.getElementById('navLinks');

  navToggle.addEventListener('click', () => {
    navLinks.classList.add('open');
  });

  navClose.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });
})();
