import { STORAGE_KEYS, THEME_MODES } from '../constants/PortfolioConstants.js';
import { PortfolioStorageError } from '../domain/PortfolioErrors.js';

/**
 * Manages dark/light theme state on the document root with safe localStorage persistence.
 */
export class ThemePreferenceService {
  /**
   * Creates a theme preference service.
   * @param {Document} [doc] - Target document object.
   * @param {Storage | null} [storage] - Optional storage backend.
   */
  constructor(doc = document, storage = null) {
    this.doc = doc;
    this.storage = storage ?? this.resolveDefaultStorage();
    this.currentTheme = THEME_MODES.DARK;
  }

  /**
   * Reads saved theme preference or falls back to dark mode, then applies it.
   * @returns {string}
   */
  initializeTheme() {
    const saved = this.readSavedTheme();
    this.applyTheme(saved ?? THEME_MODES.DARK);
    return this.currentTheme;
  }

  /**
   * Toggles between dark and light themes and persists the new choice.
   * @returns {string}
   */
  toggleTheme() {
    const nextTheme =
      this.currentTheme === THEME_MODES.DARK ? THEME_MODES.LIGHT : THEME_MODES.DARK;
    this.applyTheme(nextTheme);
    this.saveTheme(nextTheme);
    return nextTheme;
  }

  /**
   * Returns the currently active theme identifier.
   * @returns {string}
   */
  getCurrentTheme() {
    return this.currentTheme;
  }

  /**
   * Applies the theme attribute to the document root element.
   * @param {string} theme - Theme mode value from THEME_MODES.
   */
  applyTheme(theme) {
    const resolved = theme === THEME_MODES.LIGHT ? THEME_MODES.LIGHT : THEME_MODES.DARK;
    this.currentTheme = resolved;
    this.doc.documentElement.setAttribute('data-theme', resolved);
  }

  /**
   * Safely reads the saved theme preference.
   * @returns {string | null}
   */
  readSavedTheme() {
    if (!this.storage) {
      return null;
    }
    try {
      const value = this.storage.getItem(STORAGE_KEYS.THEME);
      return value === THEME_MODES.LIGHT || value === THEME_MODES.DARK ? value : null;
    } catch {
      return null;
    }
  }

  /**
   * Persists the theme preference, handling quota or privacy-mode errors gracefully.
   * @param {string} theme - Theme mode to persist.
   */
  saveTheme(theme) {
    if (!this.storage) {
      return;
    }
    try {
      this.storage.setItem(STORAGE_KEYS.THEME, theme);
    } catch (error) {
      const storageError = new PortfolioStorageError('Unable to persist theme preference.', error);
      this.doc.documentElement.setAttribute('data-storage-warning', storageError.name);
    }
  }

  /**
   * Resolves window.localStorage safely in browser contexts.
   * @returns {Storage | null}
   */
  resolveDefaultStorage() {
    try {
      return typeof globalThis.localStorage === 'undefined' ? null : globalThis.localStorage;
    } catch {
      return null;
    }
  }
}
