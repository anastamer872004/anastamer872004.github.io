/**
 * Error raised when portfolio domain or filter inputs fail validation.
 */
export class PortfolioValidationError extends Error {
  /**
   * Creates a validation error instance.
   * @param {string} message - Human-readable validation failure description.
   */
  constructor(message) {
    super(message);
    this.name = 'PortfolioValidationError';
  }
}

/**
 * Error raised when browser storage operations fail.
 */
export class PortfolioStorageError extends Error {
  /**
   * Creates a storage error instance.
   * @param {string} message - Human-readable storage error description.
   * @param {unknown} [cause] - Underlying platform error if available.
   */
  constructor(message, cause) {
    super(message, cause ? { cause } : undefined);
    this.name = 'PortfolioStorageError';
  }
}
