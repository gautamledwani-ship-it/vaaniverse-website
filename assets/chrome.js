(function () {
  'use strict';

  var mark = '<span class="logo-mark" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none"><path d="M16 2 28 9v14l-12 7L4 23V9L16 2Z" stroke="currentColor" stroke-width="1.5"/><path d="M16 8v16M9 12l7 4 7-4M9 20l7-4 7 4" stroke="#FF3B00" stroke-width="1.4" stroke-linecap="round"/></svg></span>';

  var header = [
    '<header class="nav" id="nav">',
    '  <div class="shell nav-inner">',
    '    <a class="logo" href="index.html" aria-label="Vaaniverse home">' + mark + '<span class="logo-word">Vaaniverse</span></a>',
    '    <button class="menu-toggle" id="menuToggle" aria-label="Open menu" aria-expanded="false" aria-controls="navLinks"><span></span><span></span><span></span></button>',
    '    <ul class="nav-menu" id="navLinks">',
    '      <li class="has-drop"><span class="nav-label" tabindex="0" aria-haspopup="true">What we Do? <span aria-hidden="true">↓</span></span>',
    '        <div class="drop"><span class="drop-note">Capabilities</span>',
    '          <a href="what-we-do.html">The growth system</a>',
    '          <a href="fractional-cmo.html">Fractional CMO</a>',
    '          <a href="performance-marketing.html">Performance Marketing</a>',
    '          <a href="ai-marketing.html">AI Marketing</a>',
    '        </div>',
    '      </li>',
    '      <li><a href="who-we-build-for.html">Who We Build For?</a></li>',
    '      <li><a href="insights.html">Insights</a></li>',
    '      <li><a href="about.html">About Us</a></li>',
    '      <li><a href="pricing.html">PRICING</a></li>',
    '      <li><a class="nav-cta" href="contact.html"><span class="pulse"></span>Let’s Talk <span aria-hidden="true">→</span></a></li>',
    '    </ul>',
    '  </div>',
    '</header>'
  ].join('\n');

  var footer = [
    '<footer class="footer">',
    '  <div class="shell grid footer-grid">',
    '    <div class="footer-brand" style="grid-column:1/span 4">',
    '      <a class="logo" href="index.html" aria-label="Vaaniverse home">' + mark + '<span class="logo-word">Vaaniverse</span></a>',
    '      <p>Visionary start-ups partner with us to shape ideas and become market leaders.</p>',
    '    </div>',
    '    <div style="grid-column:5/span 2"><h3>Navigate</h3><ul>',
    '      <li><a href="what-we-do.html">What we do?</a></li>',
    '      <li><a href="who-we-build-for.html">Who we build for?</a></li>',
    '      <li><a href="about.html">About Vaaniverse</a></li>',
    '      <li><a href="insights.html">Insights</a></li>',
    '      <li><a href="pricing.html">Pricing</a></li>',
    '    </ul></div>',
    '    <div style="grid-column:7/span 3"><h3>Services</h3><ul>',
    '      <li><a href="fractional-cmo.html">Fractional CMO</a></li>',
    '      <li><a href="performance-marketing.html">Performance Marketing</a></li>',
    '      <li><a href="ai-marketing.html">AI Marketing</a></li>',
    '      <li><a href="what-we-do.html">Growth Framework</a></li>',
    '      <li><a href="contact.html">Book a call</a></li>',
    '    </ul></div>',
    '    <div style="grid-column:10/span 2"><h3>Contact</h3><ul>',
    '      <li><a href="mailto:cxo@vaaniverse.com">cxo@vaaniverse.com</a></li>',
    '      <li><a href="tel:+916353422903">+91 6353422903</a></li>',
    '      <li>Vadodara, Gujarat, India</li>',
    '    </ul></div>',
    '    <div class="newsletter" style="grid-column:12/span 2">',
    '      <h3>Subscribe</h3>',
    '      <p>Notes on positioning and obvious revenue.</p>',
    '      <form data-newsletter><label class="sr-only" for="footerEmail">Email address</label><input id="footerEmail" type="email" placeholder="E-mail Address" required><button type="submit" aria-label="Subscribe">→</button></form>',
    '      <p class="form-status" aria-live="polite"></p>',
    '    </div>',
    '  </div>',
    '  <div class="shell footer-bottom">',
    '    <span>© 2025 Vaaniverse, All Rights Reserved by Vaaniverse Private Limited.</span>',
    '    <div class="socials">',
    '      <a href="https://youtube.com/@vaaniverse_unfiltered" target="_blank" rel="noopener">YouTube</a>',
    '      <a href="https://www.instagram.com/__vaaniverse_" target="_blank" rel="noopener">Instagram</a>',
    '      <a href="https://www.linkedin.com/company/vaaniverse" target="_blank" rel="noopener">LinkedIn</a>',
    '      <a href="https://x.com/chhayasinghs" target="_blank" rel="noopener">X</a>',
    '    </div>',
    '  </div>',
    '</footer>'
  ].join('\n');

  function inject(selector, html) {
    var host = document.querySelector(selector);
    if (host) host.innerHTML = html;
  }
  inject('[data-site-header]', header);
  inject('[data-site-footer]', footer);
})();


