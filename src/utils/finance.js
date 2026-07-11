/**
 * Calculates the Future Value of a Systematic Investment Plan (SIP).
 * @param {number} monthlyAmount - The amount invested per month.
 * @param {number} monthlyRate - The monthly compounding interest rate (as a decimal).
 * @param {number} months - The duration of the investment in months.
 * @returns {number} The future value of the SIP.
 */
export function fvSip(monthlyAmount, monthlyRate, months) {
  if (months <= 0) return 0;
  if (Math.abs(monthlyRate) < 1e-9) return monthlyAmount * months;
  return (
    monthlyAmount *
    ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) *
    (1 + monthlyRate)
  );
}
