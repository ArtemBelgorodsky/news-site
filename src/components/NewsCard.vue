<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useNewsStore } from '@/stores/news'
import { CalendarDays, Tag, ExternalLink } from 'lucide-vue-next'

const props = defineProps({
  item: {
    type: Object,
    required: true,
  },
})

const store = useNewsStore()

// Форматированная дата публикации
const dateLabel = computed(() => {
  const d = new Date(props.item.publishDate)
  return new Intl.DateTimeFormat('ru-RU', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(d)
})
</script>

<template>
  <article
    class="group relative overflow-hidden rounded-xl border border-primary bg-white shadow-sm transition hover:shadow-md"
  >
    <div class="aspect-video w-full overflow-hidden bg-gray-100">
      <img
        class="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
        :src="item.imageUrl || '/placeholder-news.svg'"
        :alt="item.title"
        loading="lazy"
      />
    </div>

    <div class="flex flex-col gap-3 p-5">
      <div class="flex items-center gap-2 text-xs text-gray-600">
        <span class="inline-flex items-center gap-1 rounded-md bg-gray-100 px-2 py-1 text-gray-700">
          <Tag class="h-3.5 w-3.5" /> {{ item.category }}
        </span>
        <span class="inline-flex items-center gap-1">
          <CalendarDays class="h-3.5 w-3.5" /> {{ dateLabel }}
        </span>
      </div>

      <h3 class="line-clamp-2 text-lg font-semibold text-gray-900">
        {{ item.title }}
      </h3>

      <p class="line-clamp-3 text-sm text-gray-600">
        {{ item.summary }}
      </p>

      <div class="mt-1 flex items-center justify-between">
        <div class="text-xs text-gray-500">Автор: {{ item.author }}</div>

        <RouterLink
          :to="`/news/${item.id}`"
          class="inline-flex items-center gap-1 rounded-md border border-primary bg-primary px-3 py-1.5 text-sm font-medium transition hover:bg-primary-hover text-black link"
        >
          Читать
          <ExternalLink class="h-4 w-4 text-black" />
        </RouterLink>
      </div>
    </div>
  </article>
</template>

<style scoped>
/* Визуальная часть на Tailwind */
</style>