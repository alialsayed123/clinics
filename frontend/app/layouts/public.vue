<script setup lang="ts">
/**
 * Patient-facing layout — no app sidebar, no sticky chrome.
 * Used by ``/p/budget/<token>`` (ADR 0006). Mobile-first.
 */
import { brandAttribution } from '~/config/brand'

const { t, locale } = useI18n()
const attribution = computed(() => brandAttribution(locale.value))
</script>

<template>
  <div class="min-h-screen bg-canvas flex flex-col">
    <header class="border-b border-subtle bg-surface">
      <div class="max-w-3xl mx-auto px-4 py-3 flex items-center gap-2">
        <BrandMark
          :size="28"
          decorative
        />
        <span class="text-ui text-[var(--color-nav)] dark:text-[var(--color-text)]">{{ t('app.name') }}</span>
      </div>
    </header>
    <main class="flex-1">
      <slot />
    </main>
    <footer class="border-t border-subtle py-4 px-4 text-center text-caption text-subtle">
      <p class="text-pretty">
        {{ attribution }}
      </p>
    </footer>
  </div>
</template>
