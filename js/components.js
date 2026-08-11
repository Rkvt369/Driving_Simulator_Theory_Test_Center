/*
  components.js
  Handles rendering of Header, Footer, Theme Toggling, RTL and Mobile Menu.
*/

const APP_NAME = "SimDrive";

const iconTheme = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></svg>`;
const iconRTL = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4v16"/><path d="M4 12h16"/><path d="m14 6 6 6-6 6"/></svg>`;

const renderHeader = () => {
  const currentPath = window.location.pathname;
  const isAuthPage = currentPath.includes('login') || currentPath.includes('signup') || currentPath.includes('dashboard');
  if (isAuthPage) return '';

  return `
    <header class="site-header">
      <div class="container header-container">
        <a href="index.html" class="logo">
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="M5 5l1.5 1.5"/><path d="M17.5 17.5L19 19"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="M5 19l1.5-1.5"/><path d="M17.5 6.5L19 5"/></svg>
          ${APP_NAME}
        </a>
        
        <nav class="nav-links" id="nav-links">
          <a href="index.html" class="${currentPath.endsWith('index.html') || currentPath === '/' ? 'active' : ''}">Home 1</a>
          <a href="home2.html" class="${currentPath.includes('home2') ? 'active' : ''}">Home 2</a>
          <a href="about.html" class="${currentPath.includes('about') ? 'active' : ''}">About</a>
          <a href="simulator.html" class="${currentPath.includes('simulator') ? 'active' : ''}">Simulator</a>
          <a href="theory.html" class="${currentPath.includes('theory') ? 'active' : ''}">Theory Tests</a>
          <a href="blog.html" class="${currentPath.includes('blog') ? 'active' : ''}">Blog</a>
          <a href="contact.html" class="${currentPath.includes('contact') ? 'active' : ''}">Contact</a>
          <a href="dashboard.html" class="${currentPath.includes('dashboard') ? 'active' : ''}">Dashboard</a>
          
          <div class="mobile-only-actions" style="display: none; flex-direction: column; gap: 16px; margin-top: 24px; width: 100%;">
            <a href="signup.html" class="btn btn-primary" style="width: 100%;">Sign Up</a>
          </div>
        </nav>

        <div class="header-actions">
          <button class="icon-btn" id="theme-toggle" title="Toggle Theme">
            ${iconTheme}
          </button>
          <button class="icon-btn" id="rtl-toggle" title="Toggle RTL" style="font-size:13px;font-weight:700;letter-spacing:.5px;min-width:42px">
             RTL
          </button>
          <a href="signup.html" class="btn btn-primary">Sign Up</a>
          <button class="hamburger" id="hamburger-menu">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  `;
};

const renderFooter = () => {
  const currentPath = window.location.pathname;
  const isAuthPage = currentPath.includes('login') || currentPath.includes('signup') || currentPath.includes('dashboard');
  if (isAuthPage) return '';

  return `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-col">
            <a href="index.html" class="logo" style="margin-bottom: 16px;">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="M5 5l1.5 1.5"/><path d="M17.5 17.5L19 19"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="M5 19l1.5-1.5"/><path d="M17.5 6.5L19 5"/></svg>
              ${APP_NAME}
            </a>
            <p>Train Smarter. Drive Confidently. We provide state-of-the-art simulator training and theory preparation to help you pass your test on the first try.</p>
            <div class="social-icons">
              <a href="#"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg></a>
              <a href="#"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5 .5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg></a>
              <a href="#"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg></a>
            </div>
          </div>
          <div class="footer-col">
            <h3>Quick Links</h3>
            <div class="footer-links">
              <a href="about.html">About Us</a>
              <a href="simulator.html">Simulator Practice</a>
              <a href="theory.html">Theory Tests</a>
              <a href="contact.html">Contact Us</a>
            </div>
          </div>
          <div class="footer-col">
            <h3>Student Links</h3>
            <div class="footer-links">
              <a href="login.html">Login</a>
              <a href="signup.html">Create Account</a>
              <a href="dashboard.html">Dashboard</a>
              <a href="blog.html">Driving Tips</a>
            </div>
          </div>
          <div class="footer-col">
            <h3>Contact Info</h3>
            <div class="footer-links">
              <a href="#">123 Simulator Ave, NY 10001</a>
              <a href="mailto:hello@drivesimpro.com">hello@drivesimpro.com</a>
              <a href="tel:+1234567890">+1 (234) 567-890</a>
            </div>
            <p style="margin-top: 16px; font-size: 14px;">Mon - Sat: 8:00 AM - 8:00 PM</p>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; 2026 ${APP_NAME}. All rights reserved.</p>
          <div class="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  `;
};

const setupInteractions = () => {
  // Theme Toggle
  const themeToggle = document.getElementById('theme-toggle');
  const storedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', storedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
    });
  }

  // RTL Toggle
  const rtlToggle = document.getElementById('rtl-toggle');
  const storedDir = localStorage.getItem('dir') || 'ltr';
  document.documentElement.setAttribute('dir', storedDir);

  if (rtlToggle) {
    // Sync button label to current state
    rtlToggle.textContent = storedDir === 'rtl' ? 'LTR' : 'RTL';
    rtlToggle.addEventListener('click', () => {
      const currentDir = document.documentElement.getAttribute('dir');
      const newDir = currentDir === 'ltr' ? 'rtl' : 'ltr';
      document.documentElement.setAttribute('dir', newDir);
      localStorage.setItem('dir', newDir);
      rtlToggle.textContent = newDir === 'rtl' ? 'LTR' : 'RTL';
    });
  }

  // Mobile Menu
  const hamburger = document.getElementById('hamburger-menu');
  const navLinks = document.getElementById('nav-links');
  const mobileActions = document.querySelector('.mobile-only-actions');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
      if (mobileActions) {
        mobileActions.style.display = navLinks.classList.contains('open') ? 'flex' : 'none';
      }
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
        if (mobileActions) mobileActions.style.display = 'none';
      });
    });
  }
};

const initApp = () => {
  const root = document.getElementById('app-root');
  if (root) {
    const mainContent = root.innerHTML;
    root.innerHTML = renderHeader() + '<main>' + mainContent + '</main>' + renderFooter();
    setupInteractions();
  }
};

document.addEventListener('DOMContentLoaded', initApp);
