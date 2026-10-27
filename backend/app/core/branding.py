"""Temporary product identity for user-visible backend text.

Working title only — not a registered trademark. Keep the strings aligned
with ``frontend/app/config/brand.ts``. ``support_url`` stays empty until a
real destination exists.

The DentalPin copyright and BSL notice stay visible. They do not grant
trademark rights; see the repository LICENSE.
"""

from __future__ import annotations

PRODUCT_NAME_AR = "عيادة الأسنان"
PRODUCT_NAME_LATIN = "Dental Clinic"

ATTRIBUTION_AR = (
    "يتضمن هذا البرنامج DentalPin © 2026 Dentared Odontology Services S.L. "
    "والمساهمين. الترخيص BSL 1.1 — راجع ملف LICENSE."
)
ATTRIBUTION_EN = (
    "Includes DentalPin © 2026 Dentared Odontology Services S.L. and contributors. "
    "Licensed under BSL 1.1 — see the LICENSE file."
)

# Intentionally unset. Do not invent a production URL.
SUPPORT_URL: str | None = None


def product_name(locale: str | None) -> str:
    """Arabic-first name, Latin working title for every other locale."""
    if locale and locale.lower().startswith("ar"):
        return PRODUCT_NAME_AR
    return PRODUCT_NAME_LATIN


def product_attribution(locale: str | None) -> str:
    if locale and locale.lower().startswith("ar"):
        return ATTRIBUTION_AR
    return ATTRIBUTION_EN
