<script setup lang="ts">
/**
 * Single navigation row (issue #232): shared by the sidebar and the
 * mobile drawer, flat and grouped alike. `padded` selects the
 * density — compact rows in the sidebar, 44 px rows in the drawer.
 */
defineProps<{
  to: string
  label: string
  icon: string
  active: boolean
  padded?: 'compact' | 'roomy'
  hideLabel?: boolean
  /** Light text on the navy shell. Default keeps the light-surface row. */
  tone?: 'default' | 'inverse'
}>()
</script>

<template>
  <NuxtLink
    :to="to"
    class="group flex items-center gap-3 px-3 rounded-token-md text-ui transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
    :class="[
      padded === 'roomy' ? 'py-3 min-h-11' : 'py-2',
      tone === 'inverse'
        ? 'focus-visible:outline-[var(--color-nav-text)]'
        : 'focus-visible:outline-[var(--color-primary)]',
      active && tone === 'inverse'
        ? 'bg-[var(--color-nav-active)] text-[var(--color-nav-active-text)]'
        : '',
      !active && tone === 'inverse'
        ? 'text-[var(--color-nav-muted)] hover:bg-white/10 hover:text-[var(--color-nav-text)]'
        : '',
      active && tone !== 'inverse'
        ? 'bg-[var(--color-primary-soft)] text-[var(--color-primary-soft-text)]'
        : '',
      !active && tone !== 'inverse'
        ? 'text-muted hover:bg-surface hover:text-default'
        : ''
    ]"
  >
    <UIcon
      :name="icon"
      class="shrink-0"
      :class="padded === 'roomy' ? 'w-5 h-5' : 'w-[18px] h-[18px]'"
    />
    <span
      v-if="!hideLabel"
      class="truncate"
    >{{ label }}</span>
  </NuxtLink>
</template>
