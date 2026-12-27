import { THEME_MODES } from '../constants/PortfolioConstants.js';

/**
 * Manages responsive navigation drawer state, active section highlighting, and theme switching.
 */
export class NavigationController {
  /**
   * Creates a navigation controller.
   * @param {import('../services/ThemePreferenceService.js').ThemePreferenceService} themeService - Theme service.
   */
  constructor(themeService) {
    this.themeService = themeService;
    this.menuToggle = document.getElementById('mobileMenuToggle');
    this.navList = document.getElementById('primaryNavLinks');
    this.themeToggle = document.getElementById('themeToggleBtn');
    this.navAnchors = Array.from(document.querySelectorAll('.nav-link'));
  }

  /**
   * Initializes theme state, event listeners, and scroll-based active link tracking.
   */
  initialize() {
    const activeTheme = this.themeService.initializeTheme();
    this.updateThemeButtonLabel(activeTheme);
    this.bindThemeToggle();
    this.bindMobileMenu();
    this.observeSections();
  }

  /**
   * Wires the light/dark mode toggle button.
   */
  bindThemeToggle() {
    this.themeToggle?.addEventListener('click', () => {
      const nextTheme = this.themeService.toggleTheme();
      this.updateThemeButtonLabel(nextTheme);
    });
  }

  /**
   * Updates the toggle icon and accessible label for the active theme.
   * @param {string} theme - Current theme mode value.
   */
  updateThemeButtonLabel(theme) {
    if (!this.themeToggle) {
      return;
    }
    const isDark = theme === THEME_MODES.DARK;
    this.themeToggle.textContent = isDark ? '☀' : '☾';
    this.themeToggle.setAttribute(
      'aria-label',
      isDark ? 'Switch to light theme' : 'Switch to dark theme'
    );
  }

  /**
   * Wires the mobile navigation menu toggle and auto-close on anchor selection.
   */
  bindMobileMenu() {
    this.menuToggle?.addEventListener('click', () => {
      const isOpen = this.navList?.classList.toggle('is-open') ?? false;
      this.menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
    this.navAnchors.forEach((anchor) => {
      anchor.addEventListener('click', () => {
        this.navList?.classList.remove('is-open');
        this.menuToggle?.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /**
   * Tracks visible sections with IntersectionObserver to highlight active nav links.
   */
  observeSections() {
    if (typeof globalThis.IntersectionObserver === 'undefined') {
      return;
    }
    const sections = Array.from(document.querySelectorAll('main section[id]'));
    const observer = new globalThis.IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (!visible) {
          return;
        }
        this.setActiveNavLink(`#${visible.target.id}`);
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0.05 }
    );
    sections.forEach((section) => observer.observe(section));
  }

  /**
   * Applies the active highlight class to the matching navigation link.
   * @param {string} hashHref - Section anchor href such as "#projects".
   */
  setActiveNavLink(hashHref) {
    this.navAnchors.forEach((anchor) => {
      anchor.classList.toggle('is-active', anchor.getAttribute('href') === hashHref);
    });
  }
}
