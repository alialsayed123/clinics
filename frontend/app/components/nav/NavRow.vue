<script setup lang="ts">
/**
 * Single navigation row (issue #232): shared by the sidebar and the
 * mobile drawer, flat and grouped alike. `padded` selects the
 * density — compact rows in the sidebar, 44 px rows in the drawer.
 */
const props = defineProps<{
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
    :aria-current="active ? 'page' : undefined"
    :aria-label="hideLabel ? label : undefined"
    :title="hideLabel ? label : undefined"
    class="group flex items-center gap-3 rounded-token-md text-ui transition-colors"
    :class="[
      padded === 'roomy' ? 'min-h-11 py-2.5' : 'min-h-10 py-2',
      hideLabel ? 'justify-center px-1.5' : 'ps-2.5 pe-3',
      tone === 'inverse'
        ? 'shell-nav-link'
        : 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]',
      active && tone !== 'inverse'
        ? 'bg-[var(--color-primary-soft)] text-[var(--color-primary-soft-text)]'
        : '',
      !active && tone !== 'inverse'
        ? 'text-muted hover:bg-surface hover:text-default'
        : '',
      active ? 'font-medium' : ''
    ]"
  >
    <UIcon
      :name="icon"
      class="shell-nav-icon w-[18px] h-[18px] shrink-0"
    />
    <span
      v-if="!hideLabel"
      class="truncate"
    >{{ props.label }}</span>
  </NuxtLink>
</template>
