/**
 * SubjectZone — Help & About overlay controller.
 *
 * Renders the section navigation and article column from info-content.js,
 * handles deep links, Esc / F1, focus trapping and section-to-section links.
 */

import { APP_META, FALLBACK_STATS, INFO_SECTIONS, getInfoSection } from './info-content.js';

const DEFAULT_TITLE = 'SubjectZone — SSC & HSC All-Subjects Learning App';

export class InfoView {
  constructor({ getStats } = {}) {
    this.getStats = typeof getStats === 'function' ? getStats : () => FALLBACK_STATS;
    this.overlay = document.getElementById('infoOverlay');
    this.nav = document.getElementById('infoNav');
    this.article = document.getElementById('infoArticle');
    this.scroll = document.getElementById('infoScroll');
    this.closeBtn = document.getElementById('btnCloseInfo');

    this.isOpen = false;
    this.activeId = INFO_SECTIONS[0].id;
    this.lastFocused = null;
    this.previousTitle = DEFAULT_TITLE;

    if (!this.overlay || !this.nav || !this.article) return;

    const versionLabel = this.overlay.querySelector('.info-topbar-meta');
    if (versionLabel) versionLabel.textContent = `v${APP_META.version}`;

    this.renderNav();
    this.bindEvents();
  }

  renderNav() {
    const groups = [];
    INFO_SECTIONS.forEach((section) => {
      let group = groups.find((entry) => entry.name === section.group);
      if (!group) {
        group = { name: section.group, items: [] };
        groups.push(group);
      }
      group.items.push(section);
    });

    this.nav.innerHTML = groups.map((group) => `
      <div class="info-nav-group">
        <div class="info-nav-label">${group.name}</div>
        ${group.items.map((section) => `
          <button type="button" class="info-nav-btn" data-info-id="${section.id}">
            <span>${section.nav}</span>
            <span class="info-nav-arrow" aria-hidden="true">›</span>
          </button>
        `).join('')}
      </div>
    `).join('');
  }

  bindEvents() {
    this.closeBtn?.addEventListener('click', () => this.close());

    this.overlay.addEventListener('click', (event) => {
      const navBtn = event.target.closest('[data-info-id]');
      if (navBtn) {
        this.openSection(navBtn.getAttribute('data-info-id'), { focusHeading: true });
        return;
      }
      const inlineLink = event.target.closest('[data-info-link]');
      if (inlineLink) {
        this.openSection(inlineLink.getAttribute('data-info-link'), { focusHeading: true });
      }
    });

    this.overlay.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        this.close();
        return;
      }
      if (event.key === 'Tab') this.trapFocus(event);
    });
  }

  open(sectionId = 'about') {
    if (!this.overlay) return;
    if (this.isOpen) {
      this.openSection(sectionId, { focusHeading: true });
      return;
    }

    this.lastFocused = document.activeElement;
    this.previousTitle = document.title;
    this.isOpen = true;
    this.overlay.classList.add('open');
    this.overlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('info-open');
    document.title = 'Help & About — SubjectZone';

    this.renderSection(sectionId, { focusHeading: true });
  }

  close() {
    if (!this.overlay || !this.isOpen) return;
    this.isOpen = false;
    this.overlay.classList.remove('open');
    this.overlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('info-open');
    document.title = this.previousTitle || DEFAULT_TITLE;

    const target = this.lastFocused && typeof this.lastFocused.focus === 'function'
      ? this.lastFocused
      : document.getElementById('btnOpenInfo');
    target?.focus({ preventScroll: true });
  }

  openSection(sectionId, { focusHeading = false } = {}) {
    if (!this.isOpen) {
      this.open(sectionId);
      return;
    }
    this.renderSection(sectionId, { focusHeading });
  }

  renderSection(sectionId, { focusHeading = false } = {}) {
    const section = getInfoSection(sectionId) || INFO_SECTIONS[0];
    const stats = this.getStats() || FALLBACK_STATS;
    this.activeId = section.id;

    this.article.innerHTML = `
      <header class="info-article-head">
        <span class="info-eyebrow">${section.eyebrow}</span>
        <h1>${section.title}</h1>
        <p class="info-lead">${section.lead}</p>
      </header>
      ${section.body({ meta: APP_META, stats })}
      <footer class="info-page-footer">
        <span>SubjectZone v${APP_META.version} · © ${APP_META.copyrightYear}</span>
        <span class="info-footer-nav">
          <button type="button" class="info-inline-link" data-info-link="privacy">Privacy</button>
          <span aria-hidden="true">·</span>
          <button type="button" class="info-inline-link" data-info-link="usage">Terms</button>
          <span aria-hidden="true">·</span>
          <button type="button" class="info-inline-link" data-info-link="support">Support</button>
        </span>
      </footer>
    `;

    this.nav.querySelectorAll('.info-nav-btn').forEach((btn) => {
      const active = btn.getAttribute('data-info-id') === section.id;
      btn.classList.toggle('active', active);
      if (active) {
        btn.setAttribute('aria-current', 'page');
        btn.scrollIntoView({ block: 'nearest', inline: 'center' });
      } else {
        btn.removeAttribute('aria-current');
      }
    });

    if (this.scroll) this.scroll.scrollTop = 0;

    if (focusHeading) {
      const heading = this.article.querySelector('h1');
      if (heading) {
        heading.setAttribute('tabindex', '-1');
        heading.focus({ preventScroll: true });
      }
    }
  }

  trapFocus(event) {
    const focusable = Array.from(
      this.overlay.querySelectorAll('button, [href], summary, [tabindex]:not([tabindex="-1"])')
    ).filter((el) => el.offsetParent !== null && !el.disabled);

    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
}
