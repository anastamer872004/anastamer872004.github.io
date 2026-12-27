/**
 * Safe DOM creation helper enforcing textContent-only insertion and secure external link attributes.
 */
export class DomElementBuilder {
  /**
   * Creates an HTML element with optional CSS class, text content, and attributes.
   * @param {string} tagName - HTML tag name.
   * @param {{className?: string, text?: string, attributes?: Record<string, string>}} [options] - Element options.
   * @returns {HTMLElement}
   */
  createElement(tagName, options = {}) {
    const element = document.createElement(tagName);
    if (options.className) {
      element.className = options.className;
    }
    if (options.text !== undefined && options.text !== null) {
      element.textContent = String(options.text);
    }
    if (options.attributes) {
      Object.entries(options.attributes).forEach(([key, value]) => {
        element.setAttribute(key, String(value));
      });
    }
    return element;
  }

  /**
   * Creates a safe anchor element, automatically adding noopener noreferrer for new tabs.
   * @param {string} label - Visible anchor text.
   * @param {string} href - Destination URL.
   * @param {string} className - CSS class list.
   * @param {boolean} [openInNewTab] - Whether to open in a new tab.
   * @returns {HTMLAnchorElement}
   */
  createLink(label, href, className, openInNewTab = true) {
    const attributes = { href };
    if (openInNewTab) {
      attributes.target = '_blank';
      attributes.rel = 'noopener noreferrer';
    }
    return /** @type {HTMLAnchorElement} */ (
      this.createElement('a', { className, text: label, attributes })
    );
  }

  /**
   * Creates a compact text badge element.
   * @param {string} label - Badge text.
   * @param {string} className - CSS class list.
   * @returns {HTMLSpanElement}
   */
  createBadge(label, className) {
    return /** @type {HTMLSpanElement} */ (
      this.createElement('span', { className, text: label })
    );
  }

  /**
   * Removes all child nodes from a container element safely.
   * @param {Element | null} container - Target DOM node.
   */
  clearElement(container) {
    if (!container) {
      return;
    }
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }
  }
}
