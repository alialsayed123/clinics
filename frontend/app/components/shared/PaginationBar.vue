<script setup lang="ts">
interface Props {
  page: number
  totalPages: number
  total?: number
  pageSize?: number
  /** Drop the extra divider when a parent list already draws one. */
  embedded?: boolean
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update:page': [value: number]
}>()

const { t, locale } = useI18n()
const isRtl = computed(() => locale.value === 'ar')
const prevIcon = computed(() => (isRtl.value ? 'i-lucide-chevron-right' : 'i-lucide-chevron-left'))
const nextIcon = computed(() => (isRtl.value ? 'i-lucide-chevron-left' : 'i-lucide-chevron-right'))

const canPrev = computed(() => props.page > 1)
const canNext = computed(() => props.page < props.totalPages)

function prev() {
  if (canPrev.value) emit('update:page', props.page - 1)
}
function next() {
  if (canNext.value) emit('update:page', props.page + 1)
}
</script>

<template>
  <div
    v-if="totalPages > 1"
    class="flex flex-wrap items-center justify-between gap-2"
    :class="embedded ? '' : 'pt-4 mt-4 border-t border-subtle'"
  >
    <span class="text-caption text-subtle tnum">
      {{ t('common.page', { current: page, total: totalPages }) }}
    </span>
    <div class="flex gap-2">
      <UButton
        variant="outline"
        color="neutral"
        size="sm"
        :disabled="!canPrev"
        :icon="prevIcon"
        :aria-label="t('common.previous')"
        @click="prev"
      >
        <span class="hidden sm:inline">{{ t('common.previous') }}</span>
      </UButton>
      <UButton
        variant="outline"
        color="neutral"
        size="sm"
        :disabled="!canNext"
        :trailing-icon="nextIcon"
        :aria-label="t('common.next')"
        @click="next"
      >
        <span class="hidden sm:inline">{{ t('common.next') }}</span>
      </UButton>
    </div>
  </div>
</template>
