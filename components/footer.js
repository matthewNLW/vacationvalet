/**
 * Vacation Valet — Shared Footer Component
 * Injects the footer HTML into the page.
 * Usage: <script src="components/footer.js" defer></script>
 */

(function () {
  const html = `
  <footer class="footer">
    <div class="ag-container">
      <div class="footer__top">
        <!-- Brand -->
        <div class="footer__brand">
          <div class="footer__brand-name">Vacation<span>Valet</span></div>
          <p class="footer__brand-text">
            Premium golf supplies and local essentials delivered to your
            Pawleys Island rental. Your vacation starts at the front door.
          </p>

        </div>

        <!-- Navigate -->
        <div>
          <h4 class="footer__col-title">Navigate</h4>
          <ul class="footer__links">
            <li><a href="index.html">Home</a></li>
            <li><a href="about.html">About</a></li>
            <li><a href="packages.html">Packages</a></li>
            <li><a href="how-it-works.html">How It Works</a></li>
            <li><a href="resources.html">Resources</a></li>
            <li><a href="contact.html">Contact</a></li>
          </ul>
        </div>





      <div class="footer__bottom">
        <span>&copy; 2026 Vacation Valet. All rights reserved.</span>
        <span>Pawleys Island, South Carolina</span>
      </div>
    </div>
  </footer>`;

  document.body.insertAdjacentHTML('beforeend', html);
})();
