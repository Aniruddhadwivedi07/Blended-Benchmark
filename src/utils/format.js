/**
 * Formats a number to Indian Rupee (INR) representation (e.g. Crores, Lakhs, Thousands, or Rupees).
 * @param {number} n - The numeric amount to format.
 * @returns {string} The formatted currency string.
 */
export function formatINR(n) {
  const sign = n < 0 ? "-" : "";
  const abs = Math.abs(n);
  if (abs >= 1e7) return `${sign}₹${(abs / 1e7).toFixed(2)} Cr`;
  if (abs >= 1e5) return `${sign}₹${(abs / 1e5).toFixed(2)} L`;
  if (abs >= 1e3) return `${sign}₹${(abs / 1e3).toFixed(1)}k`;
  return `${sign}₹${abs.toFixed(0)}`;
}
