<script setup lang="ts">
import { fr, es, en, pt, pt_br, de, hu, pl, it, ar } from '@nuxt/ui/locale'

import { brand } from '~/config/brand'

const { t, locale } = useI18n()

// @nuxt/ui does not ship Tamil or Telugu locales yet; fall back to English for
// built-in UI labels while vue-i18n still serves the app's ta/te messages.
const nuxtUILocales: Record<string, typeof en> = { en, fr, es, pt, 'pt-BR': pt_br, de, hu, pl, it, ar, 'ta': en, 'te': en, 'hi': en }
const nuxtUILocale = computed(() => nuxtUILocales[locale.value] || ar)

// Direction comes from the Nuxt UI locale entry (ar has dir: 'rtl').
const htmlDir = computed(() => nuxtUILocale.value.dir ?? 'ltr')

useHead(() => ({
  title: t('app.name'),
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { name: 'description', content: t('app.tagline') },
    { property: 'og:title', content: t('app.name') },
    { property: 'og:description', content: t('app.tagline') }
  ],
  link: [
    { rel: 'icon', type: 'image/svg+xml', href: brand.faviconSrc }
  ],
  htmlAttrs: {
    lang: locale.value,
    dir: htmlDir.value
  }
}))
</script>

<template>
  <UApp :locale="nuxtUILocale">
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
