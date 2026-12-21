/** Aman dipanggil kapan pun, termasuk saat gtag / fbq belum terpasang atau diblokir. */
export function trackEvent(eventName, payload = {}) {
  if (import.meta.env.DEV) console.debug('[analytics]', eventName, payload)
  try {
    window.gtag?.('event', eventName, payload)
    window.fbq?.('trackCustom', eventName, payload)
  } catch {
    // Kegagalan pelacakan tidak boleh mengganggu pengguna.
  }
}
