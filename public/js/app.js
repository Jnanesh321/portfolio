(function () {
  'use strict';

  let portfolioData = null;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderHero(profile) {
    const locationEl = document.getElementById('hero-location');
    const roleEl = document.getElementById('hero-role');
    const leadEl = document.getElementById('hero-lead');
    const statsEl = document.getElementById('hero-stats');

    if (locationEl) locationEl.textContent = profile.contact.location;
    if (roleEl) roleEl.textContent = `${profile.role}.`;
    if (leadEl) leadEl.textContent = `${profile.headline} ${profile.summary}`;

    if (statsEl && Array.isArray(profile.stats)) {
      statsEl.innerHTML = profile.stats
        .map(
          (s) => `
          <div class="stat-cell">
            <div class="stat-value">${escapeHtml(s.value)}</div>
            <div class="stat-label">${escapeHtml(s.label)}</div>
            <div class="stat-context">${escapeHtml(s.context)}</div>
          </div>`
        )
        .join('');
    }
  }

  function renderFeaturedWork(projects) {
    const grid = document.getElementById('work-grid');
    if (!grid) return;

    const featured = projects.filter((p) => p.tier === 'featured');
    grid.innerHTML = featured
      .map((p) => {
        const isLive = p.status === 'Live' || p.status === 'Production';
        const metricsHtml = (p.metrics || [])
          .slice(0, 3)
          .map(
            (m) => `
            <div>
              <span class="case-metric-val">${escapeHtml(m.value)}</span>
              <span class="case-metric-lbl">${escapeHtml(m.label)}</span>
            </div>`
          )
          .join('');

        const tagsHtml = (p.techStack || [])
          .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
          .join('');

        const liveBtn = p.liveUrl
          ? `<a href="${escapeHtml(p.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary">Live</a>`
          : '';
        const srcBtn = p.github
          ? `<a href="${escapeHtml(p.github)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm">Source</a>`
          : '';

        return `
          <article class="case-card">
            <div class="case-top">
              <span class="case-meta">${escapeHtml(p.index)} · ${escapeHtml(p.category)} · ${escapeHtml(p.timeline)}</span>
              <span class="status-badge ${isLive ? 'is-live' : ''}">
                ${isLive ? '<span class="brand-dot" aria-hidden="true"></span>' : ''}${escapeHtml(p.status)}
              </span>
            </div>
            <h3 class="case-title">${escapeHtml(p.title)}</h3>
            <p class="case-subtitle">${escapeHtml(p.subtitle)}</p>
            <div class="case-block">
              <span class="case-block-label">Architecture &amp; Problem Solved</span>
              <p>${escapeHtml(p.solution)}</p>
            </div>
            <div class="case-metrics">${metricsHtml}</div>
            <div class="tag-list">${tagsHtml}</div>
            <div class="case-footer">
              ${liveBtn}
              ${srcBtn}
              <button type="button" class="btn btn-sm" data-project-modal="${escapeHtml(p.id)}">Architecture</button>
            </div>
          </article>`;
      })
      .join('');
  }

  function renderSystemsTable(projects) {
    const table = document.getElementById('systems-table');
    if (!table) return;

    const experiments = projects.filter((p) => p.tier !== 'featured');
    const head = `
      <div class="systems-row systems-head" aria-hidden="true">
        <span>Idx</span>
        <span>System / Project</span>
        <span>Summary</span>
        <span>Stack</span>
        <span style="text-align:right">Details</span>
      </div>`;

    const rows = experiments
      .map((p) => {
        const tagsHtml = (p.techStack || [])
          .slice(0, 4)
          .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
          .join('');

        const actionHtml = p.github
          ? `<a href="${escapeHtml(p.github)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm">Source</a>`
          : `<button type="button" class="btn btn-sm" data-project-modal="${escapeHtml(p.id)}">Inspect</button>`;

        return `
          <div class="systems-row">
            <span class="sys-index">${escapeHtml(p.index)}</span>
            <div>
              <div class="sys-name">${escapeHtml(p.title)}</div>
              <span class="sys-cat">${escapeHtml(p.category)}</span>
            </div>
            <p class="sys-desc">${escapeHtml(p.overview)}</p>
            <div class="sys-tags">${tagsHtml}</div>
            <div class="sys-actions">${actionHtml}</div>
          </div>`;
      })
      .join('');

    table.innerHTML = head + rows;
  }

  function renderStack(skills) {
    const grid = document.getElementById('stack-grid');
    if (!grid || !Array.isArray(skills.categories)) return;

    grid.innerHTML = skills.categories
      .map(
        (cat) => `
        <div class="stack-card">
          <div class="stack-card-head">
            <h3 class="stack-card-title">${escapeHtml(cat.name)}</h3>
            <span class="stack-card-idx">${escapeHtml(cat.index)}</span>
          </div>
          <p class="stack-card-desc">${escapeHtml(cat.description)}</p>
          <div class="stack-items">
            ${cat.items.map((item) => `<span class="tag">${escapeHtml(item)}</span>`).join('')}
          </div>
        </div>`
      )
      .join('');
  }

  function renderExperience(profile) {
    const expList = document.getElementById('exp-list');
    const eduPanel = document.getElementById('edu-panel');

    if (expList && Array.isArray(profile.experience)) {
      expList.innerHTML = profile.experience
        .map(
          (exp) => `
          <div class="exp-item">
            <div class="exp-item-head">
              <h3 class="exp-role">${escapeHtml(exp.role)}</h3>
              <span class="exp-period">${escapeHtml(exp.period)}</span>
            </div>
            <div class="exp-org">${escapeHtml(exp.organization)}</div>
            <ul class="exp-highlights">
              ${exp.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
            </ul>
          </div>`
        )
        .join('');
    }

    if (eduPanel && profile.education) {
      const edu = profile.education;
      const certs = profile.activitiesAndCertifications || [];
      eduPanel.innerHTML = `
        <div class="exp-item">
          <div class="exp-item-head">
            <h3 class="exp-role">${escapeHtml(edu.degree)}</h3>
            <span class="exp-period">${escapeHtml(edu.expectedGraduation)}</span>
          </div>
          <div class="exp-org">${escapeHtml(edu.institution)} · ${escapeHtml(edu.affiliation)}</div>
          <p class="sys-desc">${escapeHtml(edu.status)} · CGPA ${escapeHtml(edu.cgpa)} · ${escapeHtml(edu.location)}</p>
        </div>
        <div class="exp-item">
          <div class="exp-item-head">
            <h3 class="exp-role">Competitive Programming &amp; Certifications</h3>
            <span class="exp-period">Ongoing</span>
          </div>
          <ul class="exp-highlights" style="margin-top:8px;">
            ${certs.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}
          </ul>
        </div>`;
    }
  }

  function openProjectModal(projectId) {
    if (!portfolioData || !Array.isArray(portfolioData.projects)) return;
    const project = portfolioData.projects.find((p) => p.id === projectId);
    if (!project) return;

    const modal = document.getElementById('project-modal');
    const metaEl = document.getElementById('modal-meta');
    const titleEl = document.getElementById('modal-title');
    const bodyEl = document.getElementById('modal-body');

    metaEl.textContent = `${project.category} · ${project.timeline} · ${project.status}`;
    titleEl.textContent = project.title;

    const archHtml = (project.architecture || [])
      .map(
        (a) => `
        <div class="modal-arch-item">
          <strong>${escapeHtml(a.title)}</strong>
          <p>${escapeHtml(a.description)}</p>
        </div>`
      )
      .join('');

    const highlightsHtml = (project.highlights || [])
      .map((h) => `<li>${escapeHtml(h)}</li>`)
      .join('');

    const codeHtml = project.sampleEndpoint
      ? `<div class="modal-section"><h4>Implementation Snippet</h4><pre class="modal-code"><code>${escapeHtml(project.sampleEndpoint)}</code></pre></div>`
      : '';

    bodyEl.innerHTML = `
      <div class="modal-section">
        <h4>Problem &amp; Solution</h4>
        <p class="sys-desc" style="margin-bottom:8px;">${escapeHtml(project.problem)}</p>
        <p class="sys-desc">${escapeHtml(project.solution)}</p>
      </div>
      ${archHtml ? `<div class="modal-section"><h4>System Architecture</h4>${archHtml}</div>` : ''}
      ${highlightsHtml ? `<div class="modal-section"><h4>Key Engineering Details</h4><ul class="exp-highlights">${highlightsHtml}</ul></div>` : ''}
      ${codeHtml}
    `;

    modal.classList.add('is-open');
    document.getElementById('modal-close').focus();
  }

  function closeProjectModal() {
    const modal = document.getElementById('project-modal');
    if (modal) modal.classList.remove('is-open');
  }

  function bindNavigation() {
    const toggle = document.getElementById('nav-toggle');
    const links = document.getElementById('nav-links');
    if (!toggle || !links) return;

    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });

    links.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        links.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function bindModal() {
    const modal = document.getElementById('project-modal');
    const closeBtn = document.getElementById('modal-close');

    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-project-modal]');
      if (trigger) {
        openProjectModal(trigger.getAttribute('data-project-modal'));
      }
    });

    if (closeBtn) closeBtn.addEventListener('click', closeProjectModal);
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeProjectModal();
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeProjectModal();
    });
  }

  function bindContactForm() {
    const form = document.getElementById('contact-form');
    const status = document.getElementById('contact-status');
    const submitBtn = document.getElementById('contact-submit');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const payload = {
        name: document.getElementById('contact-name').value.trim(),
        email: document.getElementById('contact-email').value.trim(),
        subject: document.getElementById('contact-subject').value.trim(),
        message: document.getElementById('contact-message').value.trim()
      };

      submitBtn.disabled = true;
      status.className = 'form-status';
      status.textContent = 'Sending...';

      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (res.ok && data.success) {
          status.className = 'form-status is-ok';
          status.textContent = data.message || 'Message received.';
          form.reset();
        } else {
          status.className = 'form-status is-err';
          status.textContent = data.error || 'Failed to send message.';
        }
      } catch (err) {
        status.className = 'form-status is-err';
        status.textContent = 'Network error. Please email jnaneshsharmah@gmail.com directly.';
      } finally {
        submitBtn.disabled = false;
      }
    });
  }

  async function init() {
    bindNavigation();
    bindModal();
    bindContactForm();

    try {
      const res = await fetch('/api/portfolio-data');
      if (!res.ok) return;
      portfolioData = await res.json();
      if (portfolioData.profile) {
        renderHero(portfolioData.profile);
        renderExperience(portfolioData.profile);
      }
      if (Array.isArray(portfolioData.projects)) {
        renderFeaturedWork(portfolioData.projects);
        renderSystemsTable(portfolioData.projects);
      }
      if (portfolioData.skills) {
        renderStack(portfolioData.skills);
      }
    } catch (err) {
      // Static HTML fallback remains visible if API is unreachable
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
