<script setup lang="ts">
import { brand } from '~/config/brand'

withDefaults(defineProps<{
  size?: number
  /** Hide the accessible name when adjacent text already says the product name. */
  decorative?: boolean
}>(), {
  size: 32,
  decorative: false
})

const { t } = useI18n()
</script>

<template>
  <img
    :src="brand.logoSrc"
    :alt="decorative ? '' : t('app.name')"
    :width="size"
    :height="size"
    class="shrink-0"
  >
</template>
