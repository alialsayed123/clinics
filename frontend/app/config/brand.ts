/**
 * Temporary product identity.
 *
 * This is a working title, not a registered trademark and not a claim
 * that a finished brand exists. Replace `nameAr`, `nameLatin`, and the
 * SVG files in `frontend/public/` when the real name and mark arrive.
 * `supportUrl` stays null until a real destination is provided — do not
 * invent a production URL or contact address here.
 *
 * The visible name in the interface comes from `app.name` in the locale
 * files, which must stay aligned with the strings below.
 * Backend copy uses `backend/app/core/branding.py`.
 */
export const brand = {
  nameAr: 'عيادة الأسنان',
  nameLatin: 'Dental Clinic',
  logoSrc: '/logo-icon.svg',
  faviconSrc: '/favicon.svg',
  /** No support or docs site until one is supplied. */
  supportUrl: null as string | null,
  attributionAr:
    'يتضمن هذا البرنامج DentalPin © 2026 Dentared Odontology Services S.L. والمساهمين. الترخيص BSL 1.1 — راجع ملف LICENSE.',
  attributionEn:
    'Includes DentalPin © 2026 Dentared Odontology Services S.L. and contributors. Licensed under BSL 1.1 — see the LICENSE file.'
} as const

export function brandAttribution(locale: string): string {
  return locale === 'ar' ? brand.attributionAr : brand.attributionEn
}
