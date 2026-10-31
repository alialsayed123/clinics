import { STORAGE_KEYS } from '~/constants/storage'
import type { Composer } from 'vue-i18n'

const LOCALE_COOKIE = 'dentalpin_locale'

/**
 * Keep the interface on Arabic for SSR and the browser.
 * Saved preferences and an older dentalpin_locale cookie are overwritten.
 */
export default defineNuxtPlugin(async (nuxtApp) => {
  const i18n = nuxtApp.$i18n as Composer
  if (i18n.locale.value !== 'ar') {
    await i18n.setLocale('ar')
  }
  if (import.meta.client) {
    localStorage.setItem(STORAGE_KEYS.LOCALE, 'ar')
    document.cookie = `${LOCALE_COOKIE}=ar; Path=/; Max-Age=31536000; SameSite=Lax`
  }
})
