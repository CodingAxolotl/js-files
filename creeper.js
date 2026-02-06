(function () {
  // Create a global namespace
  const creeper = {};

  /**
   * Calculate a math expression
   * @param {string} expression
   * @returns {Promise<number>}
   */
  creeper.calculate = async function (expression) {
    try {
      // VERY IMPORTANT: sanitize input
      if (!/^[0-9+\-*/().\s]+$/.test(expression)) {
        throw new Error("Invalid characters in expression");
      }

      // Safe-ish evaluation (still explain limits!)
      const result = Function(`"use strict"; return (${expression})`)();

      return result;
    } catch (err) {
      return `Error: ${err.message}`;
    }
  };

  // Expose globally
  window.creeper = creeper;
})();
