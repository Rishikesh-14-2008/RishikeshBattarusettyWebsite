/**
 * Page-specific renderers & interactive behaviors powered by window.SITE_DATA.
 */

(function () {
  'use strict';

  var esc = function (v) { return window.escapeHtml(v); };

  function renderTags(items, cls) {
    var extra = cls ? ' ' + cls : '';
    return '<ul class="tag-list">' + items.map(function (item) {
      return '<li class="tag' + extra + '">' + esc(item) + '</li>';
    }).join('') + '</ul>';
  }

  /* ------------------------------------------------------------------------
     Interactive SignBridge Flagship Showcase
     ------------------------------------------------------------------------ */
  function buildSignBridgeMarkup(options) {
    var sb = window.SITE_DATA.flagshipProject;
    var showRoadmap = Boolean(options && options.showRoadmap);
    var showPageLink = Boolean(options && options.showPageLink);
    var widgetId = 'sb-pipeline-' + (options && options.idSuffix ? options.idSuffix : 'main');

    var pipelineButtons = sb.pipelineStages.map(function (stage, index) {
      var activeClass = index === 0 ? ' active' : '';
      var pressed = index === 0 ? 'true' : 'false';
      return (
        '<button type="button" class="pipeline-step' + activeClass + '" data-stage-index="' + index + '" aria-pressed="' + pressed + '">' +
          '<span class="pipeline-num">' + esc(stage.step) + '</span>' +
          '<span class="pipeline-step-body">' +
            '<span class="pipeline-step-name">' + esc(stage.name) + '</span>' +
            '<span class="pipeline-step-tech">' + esc(stage.tech) + '</span>' +
          '</span>' +
        '</button>'
      );
    }).join('');

    var roadmapHtml = '';
    if (showRoadmap) {
      roadmapHtml =
        '<div class="roadmap-section">' +
          '<div class="snapshot-label">What&rsquo;s Next (Roadmap)</div>' +
          '<div class="roadmap-grid">' +
            sb.roadmap.map(function (step) {
              return (
                '<div class="roadmap-step">' +
                  '<span class="roadmap-index">STAGE ' + esc(step.step) + '</span>' +
                  '<span class="roadmap-label">' + esc(step.title) + '</span>' +
                  '<span class="roadmap-note">' + esc(step.note) + '</span>' +
                '</div>'
              );
            }).join('') +
          '</div>' +
        '</div>';
    }

    var ctaHtml = showPageLink
      ? '<div class="btn-group" style="margin-top:22px;">' +
          '<a class="btn btn-primary btn-sm" href="projects.html">Read full SignBridge overview ' + window.ICONS.arrowRight + '</a>' +
          '<a class="btn btn-secondary btn-sm" href="experience.html#uic-research">Related UIC research</a>' +
        '</div>'
      : '';

    return (
      '<article class="flagship-card reveal" id="signbridge">' +
        '<div class="flagship-top">' +
          '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">' +
            '<span class="tag tag-accent">' + esc(sb.badge) + '</span>' +
            '<span class="tag tag-status">Active &middot; ' + esc(sb.dates) + '</span>' +
          '</div>' +
          '<span class="mono muted" style="font-size:0.8rem;">UIC Research + Accessibility</span>' +
        '</div>' +
        '<h3>' + esc(sb.title) + ': ' + esc(sb.subtitle) + '</h3>' +
        '<p class="lead" style="margin-top:10px;">' + esc(sb.summary) + '</p>' +
        '<div class="flagship-grid">' +
          '<div>' +
            '<div class="story-quote">' +
              '<div class="story-quote-label">Why I built it</div>' +
              '<p>&ldquo;' + esc(sb.whyIBuiltIt) + '&rdquo;</p>' +
            '</div>' +
            '<ul class="feature-list">' +
              sb.highlights.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') +
            '</ul>' +
            '<div style="margin-top:20px;">' + renderTags(sb.stack, 'tag-accent') + '</div>' +
            ctaHtml +
          '</div>' +
          '<div class="pipeline-box" id="' + widgetId + '" aria-label="Interactive SignBridge pipeline overview">' +
            '<div class="pipeline-header">' +
              '<span class="pipeline-title">Pipeline Overview</span>' +
              '<span class="mono muted" style="font-size:0.74rem;">Select a stage</span>' +
            '</div>' +
            '<div class="pipeline-steps">' + pipelineButtons + '</div>' +
            '<div class="pipeline-detail" role="region" aria-live="polite" data-stage-detail>' +
              esc(sb.pipelineStages[0].detail) +
            '</div>' +
          '</div>' +
        '</div>' +
        roadmapHtml +
      '</article>'
    );
  }

  function bindPipeline(container) {
    var sb = window.SITE_DATA.flagshipProject;
    container.querySelectorAll('.pipeline-box').forEach(function (box) {
      var detailEl = box.querySelector('[data-stage-detail]');
      var buttons = box.querySelectorAll('.pipeline-step');
      buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var idx = parseInt(btn.getAttribute('data-stage-index'), 10);
          var stage = sb.pipelineStages[idx];
          if (!stage) return;
          buttons.forEach(function (b) {
            var active = b === btn;
            b.classList.toggle('active', active);
            b.setAttribute('aria-pressed', active ? 'true' : 'false');
          });
          detailEl.textContent = stage.detail;
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     Experience Card Renderer
     ------------------------------------------------------------------------ */
  function buildExperienceCard(role) {
    var currentBadge = role.current ? '<span class="tag tag-status">Current</span>' : '';
    var noteHtml = role.note ? '<p class="exp-note">' + esc(role.note) + '</p>' : '';
    return (
      '<article class="exp-card reveal' + (role.current ? ' is-current' : '') + '" id="' + esc(role.id) + '" data-category="' + esc(role.category) + '">' +
        '<div class="exp-header">' +
          '<div>' +
            '<h3 class="exp-role">' + esc(role.role) + '</h3>' +
            '<div class="exp-org">' + esc(role.organization) + '</div>' +
          '</div>' +
          '<div class="exp-meta">' +
            '<span class="exp-date">' + esc(role.dates) + '</span>' +
            '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
              currentBadge +
              '<span class="tag">' + esc(role.categoryLabel) + '</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<ul class="feature-list">' +
          role.bullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') +
        '</ul>' +
        noteHtml +
      '</article>'
    );
  }

  /* ------------------------------------------------------------------------
     Home Page Dynamic Sections
     ------------------------------------------------------------------------ */
  function renderHome() {
    var sbHost = document.getElementById('home-signbridge');
    if (sbHost) {
      sbHost.innerHTML = buildSignBridgeMarkup({ showRoadmap: false, showPageLink: true, idSuffix: 'home' });
      bindPipeline(sbHost);
    }

    var expHost = document.getElementById('home-experience-preview');
    if (expHost) {
      var featured = window.SITE_DATA.experience.slice(0, 3);
      expHost.innerHTML = featured.map(function (role) {
        return (
          '<article class="card card-interactive reveal" style="display:flex;flex-direction:column;gap:12px;">' +
            '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;">' +
              '<span class="tag' + (role.current ? ' tag-status' : '') + '">' + esc(role.current ? 'Current · ' + role.categoryLabel : role.categoryLabel) + '</span>' +
              '<span class="mono muted" style="font-size:0.78rem;">' + esc(role.dates) + '</span>' +
            '</div>' +
            '<div>' +
              '<h3 style="font-size:1.08rem;">' + esc(role.role) + '</h3>' +
              '<p style="color:var(--accent);font-weight:500;font-size:0.92rem;margin-top:2px;">' + esc(role.organization) + '</p>' +
            '</div>' +
            '<p style="font-size:0.92rem;line-height:1.6;">' + esc(role.bullets[0]) + '</p>' +
            '<a class="text-link" style="margin-top:auto;" href="experience.html#' + esc(role.id) + '">Details ' + window.ICONS.arrowRight + '</a>' +
          '</article>'
        );
      }).join('');
    }

    var skillsHost = document.getElementById('home-skills-preview');
    if (skillsHost) {
      skillsHost.innerHTML = window.SITE_DATA.skills.map(function (group) {
        return (
          '<div class="card reveal">' +
            '<div class="skill-group-title">' + esc(group.category) + '</div>' +
            renderTags(group.items) +
          '</div>'
        );
      }).join('');
    }
  }

  /* ------------------------------------------------------------------------
     About Page
     ------------------------------------------------------------------------ */
  function renderAbout() {
    var eduHost = document.getElementById('about-education');
    if (eduHost) {
      eduHost.innerHTML = window.SITE_DATA.education.map(function (edu) {
        var concHtml = edu.concentrations ? '<p style="font-size:0.93rem;font-weight:500;color:var(--text);">' + esc(edu.concentrations) + '</p>' : '';
        return (
          '<article class="card edu-card reveal">' +
            '<div class="edu-head">' +
              '<h3 class="edu-school">' + esc(edu.school) + '</h3>' +
              '<span class="edu-date">' + esc(edu.timeline) + '</span>' +
            '</div>' +
            '<div style="display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;">' +
              '<span class="edu-degree">' + esc(edu.degree) + '</span>' +
              '<span class="muted" style="font-size:0.88rem;">' + esc(edu.location) + '</span>' +
            '</div>' +
            concHtml +
            '<ul class="feature-list" style="margin-top:4px;">' +
              edu.details.map(function (d) { return '<li>' + esc(d) + '</li>'; }).join('') +
            '</ul>' +
          '</article>'
        );
      }).join('');
    }

    var skillsHost = document.getElementById('about-skills');
    if (skillsHost) {
      skillsHost.innerHTML = window.SITE_DATA.skills.map(function (group) {
        return (
          '<div class="card reveal">' +
            '<div class="skill-group-title">' + esc(group.category) + '</div>' +
            renderTags(group.items) +
          '</div>'
        );
      }).join('');
    }

    var langHost = document.getElementById('about-languages');
    if (langHost) {
      langHost.innerHTML = window.SITE_DATA.languages.map(function (lang) {
        return (
          '<div class="card reveal" style="display:flex;align-items:center;justify-content:space-between;gap:12px;">' +
            '<strong style="font-size:1rem;color:var(--text);">' + esc(lang.name) + '</strong>' +
            '<span class="tag tag-accent">' + esc(lang.level) + '</span>' +
          '</div>'
        );
      }).join('');
    }

    var focusHost = document.getElementById('about-focus');
    if (focusHost) {
      focusHost.innerHTML = window.SITE_DATA.profile.currentFocus.map(function (item) {
        return '<li>' + esc(item) + '</li>';
      }).join('');
    }
  }

  /* ------------------------------------------------------------------------
     Experience Page (Filterable)
     ------------------------------------------------------------------------ */
  function renderExperience() {
    var listHost = document.getElementById('experience-list');
    if (!listHost) return;

    function draw(filter, immediate) {
      var roles = window.SITE_DATA.experience.filter(function (role) {
        return filter === 'all' || role.category === filter;
      });
      listHost.innerHTML = roles.map(buildExperienceCard).join('');
      if (immediate) {
        listHost.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in-view'); });
      } else {
        window.initReveals();
      }
    }

    draw('all', false);

    var filterBtns = document.querySelectorAll('[data-exp-filter]');
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var filter = btn.getAttribute('data-exp-filter');
        filterBtns.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        draw(filter, true);
      });
    });

    // If URL has a hash pointing to a role, scroll smoothly to it after render
    if (window.location.hash) {
      var target = document.querySelector(window.location.hash);
      if (target) {
        setTimeout(function () {
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 80);
      }
    }
  }

  /* ------------------------------------------------------------------------
     Projects Page
     ------------------------------------------------------------------------ */
  function renderProjects() {
    var sbHost = document.getElementById('projects-signbridge');
    if (sbHost) {
      sbHost.innerHTML = buildSignBridgeMarkup({ showRoadmap: true, showPageLink: false, idSuffix: 'projects' });
      bindPipeline(sbHost);
    }

    var otherHost = document.getElementById('projects-other');
    if (otherHost) {
      var cards = window.SITE_DATA.projects.map(function (proj) {
        var linkHtml = proj.link
          ? '<a class="text-link" style="margin-top:auto;" href="' + esc(proj.link) + '" target="_blank" rel="noopener noreferrer">View project ' + window.ICONS.external + '</a>'
          : '';
        return (
          '<article class="card card-interactive reveal" id="' + esc(proj.id) + '" style="display:flex;flex-direction:column;gap:14px;">' +
            '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;">' +
              '<span class="tag tag-accent">' + esc(proj.subtitle) + '</span>' +
              '<span class="mono muted" style="font-size:0.8rem;">' + esc(proj.dates) + '</span>' +
            '</div>' +
            '<div>' +
              '<h3>' + esc(proj.title) + '</h3>' +
              '<p style="margin-top:6px;">' + esc(proj.summary) + '</p>' +
            '</div>' +
            (proj.highlights && proj.highlights.length
              ? '<ul class="feature-list">' + proj.highlights.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') + '</ul>'
              : '') +
            '<div style="margin-top:auto;padding-top:6px;">' + renderTags(proj.stack) + '</div>' +
            linkHtml +
          '</article>'
        );
      }).join('');

      var futureSlot =
        '<div class="project-slot reveal">' +
          '<span class="mono" style="font-size:0.78rem;letter-spacing:0.06em;text-transform:uppercase;color:var(--accent);">Room to grow</span>' +
          '<h3 style="color:var(--text);">More projects coming</h3>' +
          '<p style="font-size:0.92rem;color:var(--text-muted);">Follow my latest work and repositories on GitHub while I continue building SignBridge and exploring AI/ML and backend engineering.</p>' +
          '<a class="btn btn-secondary btn-sm" style="margin-top:8px;" href="' + esc(window.SITE_DATA.profile.github) + '" target="_blank" rel="noopener noreferrer">' +
            window.ICONS.github + ' Visit GitHub' +
          '</a>' +
        '</div>';

      otherHost.innerHTML = cards + futureSlot;
    }
  }

  /* ------------------------------------------------------------------------
     Certifications Page (Filterable)
     ------------------------------------------------------------------------ */
  function certIconFor(cat) {
    if (cat === 'security') return window.ICONS.shield;
    if (cat === 'programming') return window.ICONS.code;
    return window.ICONS.cpu;
  }

  function renderCertifications() {
    var certHost = document.getElementById('certs-grid');
    if (certHost) {
      var drawCerts = function (filter) {
        var list = window.SITE_DATA.certifications.filter(function (cert) {
          return filter === 'all' || cert.category === filter;
        });
        certHost.innerHTML = list.map(function (cert) {
          return (
            '<article class="card card-interactive cert-card reveal in-view">' +
              '<div style="display:flex;gap:14px;align-items:flex-start;">' +
                '<div class="cert-icon">' + certIconFor(cert.category) + '</div>' +
                '<div>' +
                  '<h3 style="font-size:1.03rem;line-height:1.35;">' + esc(cert.title) + '</h3>' +
                  '<div class="cert-issuer">' + esc(cert.issuer) + '</div>' +
                '</div>' +
              '</div>' +
              '<div><span class="tag tag-accent">' + esc(cert.categoryLabel) + '</span></div>' +
            '</article>'
          );
        }).join('');
      };

      drawCerts('all');

      var filterBtns = document.querySelectorAll('[data-cert-filter]');
      filterBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var filter = btn.getAttribute('data-cert-filter');
          filterBtns.forEach(function (b) {
            var active = b === btn;
            b.classList.toggle('active', active);
            b.setAttribute('aria-pressed', active ? 'true' : 'false');
          });
          drawCerts(filter);
        });
      });
    }

    var honorHost = document.getElementById('honors-list');
    if (honorHost) {
      honorHost.innerHTML = window.SITE_DATA.learningAndHonors.map(function (item) {
        return (
          '<div class="honor-row reveal">' +
            '<span class="honor-dot" aria-hidden="true"></span>' +
            '<div>' +
              '<div style="display:flex;flex-wrap:wrap;gap:6px 12px;align-items:baseline;">' +
                '<h3 style="font-size:1.02rem;">' + esc(item.title) + '</h3>' +
                '<span class="mono muted" style="font-size:0.78rem;">' + esc(item.meta) + '</span>' +
              '</div>' +
              '<p style="font-size:0.92rem;margin-top:4px;">' + esc(item.description) + '</p>' +
            '</div>' +
          '</div>'
        );
      }).join('');
    }
  }

  /* ------------------------------------------------------------------------
     Contact Page (Mailto Composer)
     ------------------------------------------------------------------------ */
  function renderContact() {
    var form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var name = (document.getElementById('contact-name').value || '').trim();
      var subject = (document.getElementById('contact-subject').value || '').trim();
      var message = (document.getElementById('contact-message').value || '').trim();

      var email = window.SITE_DATA.profile.email;
      var fullSubject = subject || (name ? 'Hello from ' + name : 'Hello Rishikesh');
      var bodyParts = [];
      if (message) bodyParts.push(message);
      if (name) bodyParts.push('\n— ' + name);

      var mailtoUrl = 'mailto:' + email +
        '?subject=' + encodeURIComponent(fullSubject) +
        '&body=' + encodeURIComponent(bodyParts.join('\n'));

      window.showToast('Opening your email app…');
      window.location.href = mailtoUrl;
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var page = document.body.getAttribute('data-page');
    if (page === 'home') renderHome();
    if (page === 'about') renderAbout();
    if (page === 'experience') renderExperience();
    if (page === 'projects') renderProjects();
    if (page === 'certifications') renderCertifications();
    if (page === 'contact') renderContact();
    window.initReveals();
    window.bindCopyButtons();
  });
})();
