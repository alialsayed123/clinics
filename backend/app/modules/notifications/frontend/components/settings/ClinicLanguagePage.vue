<script setup lang="ts">
const { t } = useI18n()
const { settings, loading, saving, fetch, update } = useCommunicationsSettings()

onMounted(fetch)

async function save() {
  await update({ language: 'ar' })
}
</script>

<template>
  <UCard v-if="!loading">
    <div class="space-y-4">
      <div>
        <p class="font-medium">
          {{ t('notifications.communications.language.title') }}
        </p>
        <p class="text-xs text-[var(--ui-text-muted)] mt-1 max-w-xl">
          {{ t('notifications.communications.language.help') }}
        </p>
      </div>
      <p class="text-body">
        العربية
      </p>
    </div>
    <template
      v-if="settings && settings.language !== 'ar'"
      #footer
    >
      <div class="flex justify-end">
        <UButton
          color="primary"
          :loading="saving"
          @click="save"
        >
          {{ t('notifications.communications.language.save') }}
        </UButton>
      </div>
    </template>
  </UCard>
</template>
