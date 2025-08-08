/**
 * Format an integer amount in cents to a localized currency string.
 * @param cents - price in cents (e.g., 2499 for €24.99)
 * @param currency - ISO 4217 code (default "EUR")
 * @param locale - BCP 47 locale (default "de-DE")
 */
export function formatPrice(cents: number, currency = "EUR", locale = "de-DE") {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(cents / 100);
}
