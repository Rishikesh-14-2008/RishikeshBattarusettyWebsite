/**
 * Shared UI chrome, theme toggle, mobile navigation, scroll progress,
 * accessible copy-to-clipboard toast, and SVG icon library.
 */

(function () {
  'use strict';

  var THEME_KEY = 'rb-portfolio-theme';

  var NAV_ITEMS = [
    { id: 'home', label: 'Home', href: 'index.html' },
    { id: 'about', label: 'About', href: 'about.html' },
    { id: 'experience', label: 'Experience', href: 'experience.html' },
    { id: 'projects', label: 'Projects', href: 'projects.html' },
    { id: 'certifications', label: 'Certifications', href: 'certifications.html' },
    { id: 'contact', label: 'Contact', href: 'contact.html' }
  ];

  window.ICONS = {
    arrowRight: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    external: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>',
    mapPin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
    sun: '<svg class="theme-icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
    moon: '<svg class="theme-icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="7" y2="7"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="17" y2="17"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    cpu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>'
  };

  window.escapeHtml = function (value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };

  function getPreferredTheme() {
    try {
      var saved = localStorage.getItem(THEME_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch (e) { /* ignore storage errors */ }
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    var toggleBtns = document.querySelectorAll('[data-theme-toggle]');
    toggleBtns.forEach(function (btn) {
      btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
      btn.setAttribute('title', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    });
  }

  function toggleTheme() {
    var current = document.documentElement.getAttribute('data-theme') || 'light';
    var next = current === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch (e) { /* ignore storage errors */ }
    applyTheme(next);
  }

  var toastTimer = null;
  window.showToast = function (message) {
    var toast = document.getElementById('rb-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'rb-toast';
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('show');
    }, 2600);
  };

  function bindCopyButtons() {
    document.querySelectorAll('[data-copy-email]').forEach(function (btn) {
      if (btn.dataset.copyBound) return;
      btn.dataset.copyBound = 'true';
      btn.addEventListener('click', function () {
        var email = btn.getAttribute('data-copy-email') || (window.SITE_DATA && window.SITE_DATA.profile.email);
        if (!email) return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(function () {
            window.showToast('Copied ' + email);
          }).catch(function () {
            fallbackCopy(email);
          });
        } else {
          fallbackCopy(email);
        }
      });
    });
  }

  function fallbackCopy(text) {
    var textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      window.showToast('Copied ' + text);
    } catch (e) {
      window.showToast('Email: ' + text);
    }
    document.body.removeChild(textarea);
  }

  window.bindCopyButtons = bindCopyButtons;

  function renderHeader(activePage) {
    var host = document.getElementById('site-header-host');
    if (!host) return;
    var profile = window.SITE_DATA.profile;

    var desktopLinks = NAV_ITEMS.map(function (item) {
      var currentAttr = item.id === activePage ? ' aria-current="page"' : '';
      return '<a class="nav-link" href="' + item.href + '"' + currentAttr + '>' + item.label + '</a>';
    }).join('');

    var mobileLinks = NAV_ITEMS.map(function (item) {
      var currentAttr = item.id === activePage ? ' aria-current="page"' : '';
      return '<a class="nav-link" href="' + item.href + '"' + currentAttr + '>' + item.label + '</a>';
    }).join('');

    host.innerHTML =
      '<div class="scroll-progress" id="scroll-progress" aria-hidden="true"></div>' +
      '<header class="site-header">' +
        '<div class="container header-inner">' +
          '<a class="brand" href="index.html" aria-label="' + window.escapeHtml(profile.name) + ' — Home">' +
            '<span class="brand-mark" aria-hidden="true">' + window.escapeHtml(profile.initials) + '</span>' +
            '<span class="brand-name">' + window.escapeHtml(profile.name) + '</span>' +
          '</a>' +
          '<nav class="nav-desktop" aria-label="Primary navigation">' + desktopLinks + '</nav>' +
          '<div class="header-actions">' +
            '<button class="icon-btn" type="button" data-theme-toggle aria-label="Toggle color theme">' +
              window.ICONS.sun + window.ICONS.moon +
            '</button>' +
            '<button class="icon-btn menu-toggle" type="button" id="mobile-menu-open" aria-label="Open navigation menu" aria-controls="mobile-nav" aria-expanded="false">' +
              window.ICONS.menu +
            '</button>' +
          '</div>' +
        '</div>' +
      '</header>' +
      '<div class="mobile-nav-backdrop" id="mobile-nav-backdrop" aria-hidden="true"></div>' +
      '<aside class="mobile-nav" id="mobile-nav" aria-label="Mobile navigation" aria-hidden="true">' +
        '<div class="mobile-nav-head">' +
          '<span class="brand">' +
            '<span class="brand-mark" aria-hidden="true">' + window.escapeHtml(profile.initials) + '</span>' +
            '<span>Menu</span>' +
          '</span>' +
          '<button class="icon-btn" type="button" id="mobile-menu-close" aria-label="Close navigation menu">' +
            window.ICONS.close +
          '</button>' +
        '</div>' +
        '<nav style="display:flex;flex-direction:column;gap:4px;" aria-label="Mobile links">' + mobileLinks + '</nav>' +
        '<div class="mobile-nav-footer">' +
          '<a class="btn btn-primary btn-sm" href="mailto:' + window.escapeHtml(profile.email) + '">' + window.ICONS.mail + ' Email me</a>' +
          '<div style="display:flex;gap:8px;">' +
            '<a class="btn btn-secondary btn-sm" style="flex:1;" href="' + window.escapeHtml(profile.github) + '" target="_blank" rel="noopener noreferrer">' + window.ICONS.github + ' GitHub</a>' +
            '<a class="btn btn-secondary btn-sm" style="flex:1;" href="' + window.escapeHtml(profile.linkedin) + '" target="_blank" rel="noopener noreferrer">' + window.ICONS.linkedin + ' LinkedIn</a>' +
          '</div>' +
        '</div>' +
      '</aside>';

    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      btn.addEventListener('click', toggleTheme);
    });

    var openBtn = document.getElementById('mobile-menu-open');
    var closeBtn = document.getElementById('mobile-menu-close');
    var drawer = document.getElementById('mobile-nav');
    var backdrop = document.getElementById('mobile-nav-backdrop');

    function setDrawer(open) {
      drawer.classList.toggle('open', open);
      backdrop.classList.toggle('open', open);
      drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
      if (open) {
        closeBtn.focus();
      } else {
        openBtn.focus();
      }
    }

    openBtn.addEventListener('click', function () { setDrawer(true); });
    closeBtn.addEventListener('click', function () { setDrawer(false); });
    backdrop.addEventListener('click', function () { setDrawer(false); });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && drawer.classList.contains('open')) {
        setDrawer(false);
      }
    });
  }

  function renderFooter() {
    var host = document.getElementById('site-footer-host');
    if (!host) return;
    var profile = window.SITE_DATA.profile;
    var year = new Date().getFullYear();

    var footerLinks = NAV_ITEMS.map(function (item) {
      return '<a href="' + item.href + '">' + item.label + '</a>';
    }).join('');

    host.innerHTML =
      '<footer class="site-footer">' +
        '<div class="container">' +
          '<div class="footer-grid">' +
            '<div>' +
              '<a class="brand" href="index.html" style="margin-bottom:8px;">' +
                '<span class="brand-mark" aria-hidden="true">' + window.escapeHtml(profile.initials) + '</span>' +
                '<span>' + window.escapeHtml(profile.name) + '</span>' +
              '</a>' +
              '<p class="muted" style="font-size:0.9rem;max-width:44ch;margin-top:6px;">' +
                'CS student at UIC (AI &amp; Software Engineering) · AI/ML research · Full-stack developer · ' + window.escapeHtml(profile.location) +
              '</p>' +
              '<div class="hero-social-links" style="margin-top:14px;">' +
                '<a class="social-chip" href="' + window.escapeHtml(profile.github) + '" target="_blank" rel="noopener noreferrer">' + window.ICONS.github + ' GitHub</a>' +
                '<a class="social-chip" href="' + window.escapeHtml(profile.linkedin) + '" target="_blank" rel="noopener noreferrer">' + window.ICONS.linkedin + ' LinkedIn</a>' +
                '<a class="social-chip" href="mailto:' + window.escapeHtml(profile.email) + '">' + window.ICONS.mail + ' Email</a>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<p class="snapshot-label" style="margin-bottom:10px;">Pages</p>' +
              '<nav class="footer-nav" aria-label="Footer navigation">' + footerLinks + '</nav>' +
            '</div>' +
          '</div>' +
          '<div class="footer-bottom">' +
            '<span>&copy; ' + year + ' ' + window.escapeHtml(profile.name) + '</span>' +
            '<span>' + window.escapeHtml(profile.location) + ' &middot; Built for speed, accessibility &amp; clarity</span>' +
          '</div>' +
        '</div>' +
      '</footer>';
  }

  function initScrollProgress() {
    var bar = document.getElementById('scroll-progress');
    if (!bar) return;
    var ticking = false;
    function update() {
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var ratio = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      bar.style.width = ratio + '%';
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });
    update();
  }

  window.initReveals = function () {
    var els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    if (!('IntersectionObserver' in window) || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
      els.forEach(function (el) { el.classList.add('in-view'); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01, rootMargin: '0px 0px 48px 0px' });

    els.forEach(function (el) {
      if (!el.classList.contains('in-view')) observer.observe(el);
    });
  };

  document.addEventListener('DOMContentLoaded', function () {
    var activePage = document.body.getAttribute('data-page') || 'home';
    renderHeader(activePage);
    renderFooter();
    applyTheme(getPreferredTheme());
    initScrollProgress();
    bindCopyButtons();
    window.initReveals();
  });
})();
