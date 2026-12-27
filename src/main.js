import { PortfolioApplication } from './ui/PortfolioApplication.js';

/**
 * Bootstraps the portfolio application once the DOM is ready.
 */
document.addEventListener('DOMContentLoaded', () => {
  const app = new PortfolioApplication();
  app.start();
});
