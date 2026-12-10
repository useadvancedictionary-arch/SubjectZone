/**
 * SubjectZone - Reader settings
 * Typeface, size, weight, style, line spacing and colour for the
 * question / answer text. Preferences are stored only on this device.
 */

const STORAGE_KEY = 'sz-reader-settings-v1';

const FAMILIES = {
  body: { label: 'Default', stack: 'var(--font-body)' },
  display: { label: 'Outfit', stack: 'var(--font-display)' },
  serif: { label: 'Serif', stack: "Georgia, 'Iowan Old Style', 'Times New Roman', serif" },
  mono: { label: 'Mono', stack: 'var(--font-mono)' },
  system: { label: 'System', stack: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" },
};

const WEIGHTS = ['default', '400', '500', '600', '700'];
const LINE_HEIGHTS = [1.4, 1.55, 1.8];
const COLOR_PRESETS = ['default', '#ffffff', '#cbd5e1', '#f5e6c8'];

const DEFAULTS = {
  family: 'body',
  size: 100,
  weight: 'default',
  italic: false,
  lineHeight: 1.55,
  color: 'default',
};

const DEFAULT_QUESTION_COLOR = '#f8fafc';
const DEFAULT_ANSWER_COLOR = '#e2e8f0';

function clampSize(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return DEFAULTS.size;
  return Math.min(160, Math.max(85, Math.round(n)));
}

function normalize(raw) {
  const next = { ...DEFAULTS };
  if (!raw || typeof raw !== 'object') return next;

  if (Object.prototype.hasOwnProperty.call(FAMILIES, raw.family)) next.family = raw.family;
  next.size = clampSize(raw.size);
  if (WEIGHTS.includes(String(raw.weight))) next.weight = String(raw.weight);
  next.italic = raw.italic === true;
  if (LINE_HEIGHTS.includes(Number(raw.lineHeight))) next.lineHeight = Number(raw.lineHeight);
  if (COLOR_PRESETS.includes(raw.color) || /^#[0-9a-f]{6}$/i.test(raw.color || '')) {
    next.color = raw.color;
  }
  return next;
}

export class ReaderSettings {
  constructor() {
    this.root = document.documentElement;
    this.backdrop = document.getElementById('fontModalBackdrop');
    this.state = this.load();
    this.apply();
    this.syncUI();
    this.bind();
  }

  get isOpen() {
    return !!this.backdrop && this.backdrop.classList.contains('open');
  }

  load() {
    try {
      return normalize(JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null'));
    } catch (err) {
      return { ...DEFAULTS };
    }
  }

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch (err) {
      // Storage can be unavailable (private browsing, locked-down webview):
      // settings still apply for this session.
    }
  }

  apply() {
    const { family, size, weight, italic, lineHeight, color } = this.state;
    const style = this.root.style;

    style.setProperty('--reader-family', FAMILIES[family].stack);
    style.setProperty('--reader-scale', String(size / 100));
    style.setProperty('--reader-qweight', weight === 'default' ? '600' : weight);
    style.setProperty('--reader-aweight', weight === 'default' ? '400' : weight);
    style.setProperty('--reader-italic', italic ? 'italic' : 'normal');
    style.setProperty('--reader-line-height', String(lineHeight));
    style.setProperty('--reader-qcolor', color === 'default' ? DEFAULT_QUESTION_COLOR : color);
    style.setProperty('--reader-acolor', color === 'default' ? DEFAULT_ANSWER_COLOR : color);
    style.setProperty('--reader-ocolor', color === 'default' ? 'var(--text-secondary)' : color);
  }

  update(patch, { persist = true } = {}) {
    this.state = normalize({ ...this.state, ...patch });
    this.apply();
    this.syncUI();
    if (persist) this.save();
  }

  reset() {
    this.state = { ...DEFAULTS };
    this.apply();
    this.syncUI();
    this.save();
  }

  syncUI() {
    if (!this.backdrop) return;
    const { family, size, weight, italic, lineHeight, color } = this.state;

    this.backdrop.querySelectorAll('[data-family]').forEach((btn) => {
      const active = btn.dataset.family === family;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    this.backdrop.querySelectorAll('[data-weight]').forEach((btn) => {
      const active = btn.dataset.weight === weight;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    this.backdrop.querySelectorAll('[data-line]').forEach((btn) => {
      const active = Number(btn.dataset.line) === lineHeight;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    const ital = this.backdrop.querySelector('#btnFontItalic');
    if (ital) {
      ital.classList.toggle('active', italic);
      ital.setAttribute('aria-pressed', String(italic));
    }

    const range = this.backdrop.querySelector('#fontSizeRange');
    if (range) range.value = String(size);
    const sizeValue = this.backdrop.querySelector('#fontSizeValue');
    if (sizeValue) sizeValue.textContent = `${size}%`;

    const familyValue = this.backdrop.querySelector('#fontFamilyValue');
    if (familyValue) familyValue.textContent = FAMILIES[family].label;

    this.backdrop.querySelectorAll('[data-color]').forEach((btn) => {
      const active = btn.dataset.color === color;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    const colorInput = this.backdrop.querySelector('#fontColorInput');
    if (colorInput && /^#[0-9a-f]{6}$/i.test(color)) colorInput.value = color;
    const customWrap = this.backdrop.querySelector('.font-color-custom');
    if (customWrap) {
      const isCustom = color !== 'default' && !COLOR_PRESETS.includes(color);
      customWrap.classList.toggle('active', isCustom);
    }

    const preview = this.backdrop.querySelector('#fontPreview');
    if (preview) {
      preview.style.setProperty('--preview-family', FAMILIES[family].stack);
      preview.style.setProperty('--preview-scale', String(size / 100));
      preview.style.setProperty('--preview-weight', weight === 'default' ? '400' : weight);
      preview.style.setProperty('--preview-italic', italic ? 'italic' : 'normal');
      preview.style.setProperty('--preview-line-height', String(lineHeight));
      preview.style.setProperty('--preview-color', color === 'default' ? DEFAULT_ANSWER_COLOR : color);
    }
  }

  open() {
    if (!this.backdrop) return;
    this.lastFocused = document.activeElement;
    this.backdrop.classList.add('open');
    this.backdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('font-modal-open');
    const focusTarget = this.backdrop.querySelector('.seg-btn.active') || this.backdrop.querySelector('button');
    if (focusTarget) focusTarget.focus({ preventScroll: true });
  }

  close() {
    if (!this.backdrop) return;
    this.backdrop.classList.remove('open');
    this.backdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('font-modal-open');
    if (this.lastFocused && typeof this.lastFocused.focus === 'function') {
      this.lastFocused.focus({ preventScroll: true });
    }
  }

  bind() {
    const openBtn = document.getElementById('btnOpenFontSettings');
    if (openBtn) openBtn.addEventListener('click', () => this.open());

    if (!this.backdrop) return;

    const closeBtn = this.backdrop.querySelector('#btnCloseFontModal');
    if (closeBtn) closeBtn.addEventListener('click', () => this.close());

    this.backdrop.addEventListener('click', (e) => {
      if (e.target === this.backdrop) this.close();
    });

    document.addEventListener('keydown', (e) => {
      if (!this.isOpen) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        this.close();
        return;
      }
      if (e.key === 'Tab') {
        const focusables = [...this.backdrop.querySelectorAll(
          'button, input, select, textarea, a[href], [tabindex]:not([tabindex="-1"])'
        )].filter((el) => !el.disabled && el.offsetParent !== null);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    this.backdrop.addEventListener('click', (e) => {
      const familyBtn = e.target.closest('[data-family]');
      if (familyBtn) {
        this.update({ family: familyBtn.dataset.family });
        return;
      }

      const weightBtn = e.target.closest('[data-weight]');
      if (weightBtn) {
        this.update({ weight: weightBtn.dataset.weight });
        return;
      }

      const lineBtn = e.target.closest('[data-line]');
      if (lineBtn) {
        this.update({ lineHeight: Number(lineBtn.dataset.line) });
        return;
      }

      const colorBtn = e.target.closest('[data-color]');
      if (colorBtn) {
        this.update({ color: colorBtn.dataset.color });
      }
    });

    const range = this.backdrop.querySelector('#fontSizeRange');
    if (range) {
      range.addEventListener('input', (e) => this.update({ size: e.target.value }, { persist: false }));
      range.addEventListener('change', () => this.save());
    }

    const smaller = this.backdrop.querySelector('#btnFontSmaller');
    const larger = this.backdrop.querySelector('#btnFontLarger');
    if (smaller) smaller.addEventListener('click', () => this.update({ size: this.state.size - 5 }));
    if (larger) larger.addEventListener('click', () => this.update({ size: this.state.size + 5 }));

    const ital = this.backdrop.querySelector('#btnFontItalic');
    if (ital) ital.addEventListener('click', () => this.update({ italic: !this.state.italic }));

    const colorInput = this.backdrop.querySelector('#fontColorInput');
    if (colorInput) {
      colorInput.addEventListener('input', (e) => this.update({ color: e.target.value }, { persist: false }));
      colorInput.addEventListener('change', () => this.save());
    }

    const resetBtn = this.backdrop.querySelector('#btnResetFontSettings');
    if (resetBtn) resetBtn.addEventListener('click', () => this.reset());
  }
}
