import { TOAST_DURATION_MS } from '../constants/PortfolioConstants.js';

/**
 * Handles clipboard copying with graceful fallback and accessible toast feedback.
 */
export class ClipboardNotificationService {
  /**
   * Creates a clipboard notification service bound to a toast element.
   * @param {HTMLElement | null} toastElement - Toast container element.
   * @param {Document} [doc] - Document reference for fallback copy operations.
   */
  constructor(toastElement, doc = document) {
    this.toastElement = toastElement;
    this.doc = doc;
    this.hideTimerId = null;
  }

  /**
   * Copies text to clipboard and displays a confirmation or fallback toast message.
   * @param {string} value - Text value to copy.
   * @param {string} label - Friendly label shown in the notification.
   * @returns {Promise<boolean>}
   */
  async copyText(value, label) {
    if (!value) {
      this.showToast(`No ${label} available to copy.`);
      return false;
    }
    try {
      if (globalThis.navigator?.clipboard?.writeText) {
        await globalThis.navigator.clipboard.writeText(value);
      } else {
        this.copyViaFallbackInput(value);
      }
      this.showToast(`${label} copied: ${value}`);
      return true;
    } catch {
      this.showToast(`Could not copy automatically. ${label}: ${value}`);
      return false;
    }
  }

  /**
   * Displays a transient status message in the toast banner.
   * @param {string} message - Message displayed to the user.
   */
  showToast(message) {
    if (!this.toastElement) {
      return;
    }
    this.toastElement.textContent = message;
    this.toastElement.classList.add('is-visible');
    if (this.hideTimerId !== null) {
      globalThis.clearTimeout(this.hideTimerId);
    }
    this.hideTimerId = globalThis.setTimeout(() => {
      this.toastElement.classList.remove('is-visible');
      this.hideTimerId = null;
    }, TOAST_DURATION_MS);
  }

  /**
   * Fallback copy strategy using a temporary off-screen textarea.
   * @param {string} value - Text value to select and copy.
   */
  copyViaFallbackInput(value) {
    const textarea = this.doc.createElement('textarea');
    textarea.value = value;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    this.doc.body.appendChild(textarea);
    textarea.select();
    this.doc.execCommand('copy');
    this.doc.body.removeChild(textarea);
  }
}
