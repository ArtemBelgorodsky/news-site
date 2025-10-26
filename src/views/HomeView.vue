<script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useNewsStore } from '@/stores/news'
import NewsCard from '@/components/NewsCard.vue'
import { CalendarDays, Tag, ExternalLink } from 'lucide-vue-next'

const route = useRoute()
const store = useNewsStore()

// Фильтр по категории из query
const categoryFilter = computed(() => route.query.category || null)

// Опубликованные новости
const allPublished = computed(() => store.publishedNews)

// Фильтрованные новости
const filteredNews = computed(() => {
  if (!categoryFilter.value) return allPublished.value
  return allPublished.value.filter(n => n.category === categoryFilter.value)
})

// Главная новость (первая в списке)
const mainNews = computed(() => filteredNews.value[0] || null)

// Остальные новости (без главной)
const otherNews = computed(() => filteredNews.value.slice(1))

// Категории для боковой панели
const categories = computed(() => store.categories)

// Новости по категориям для боковой панели
const newsByCategory = computed(() => {
  const result = {}
  categories.value.forEach(cat => {
    result[cat] = allPublished.value.filter(n => n.category === cat).slice(0, 3)
  })
  return result
})

// Формат даты
function formatDate(iso) {
  try {
    return new Intl.DateTimeFormat('ru-RU', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(iso))
  } catch {
    return iso
  }
}
</script>

<template>
  <section class="space-y-8">
    <!-- Заголовок -->
    <header class="text-center">
      <h1 class="text-3xl font-bold tracking-tight text-gray-900">
        {{ categoryFilter ? `Новости: ${categoryFilter}` : 'Последние новости' }}
      </h1>
      <p class="text-sm text-gray-600 mt-2">
        {{ categoryFilter ? `Материалы в рубрике ${categoryFilter}` : 'Свежие опубликованные материалы' }}
      </p>
    </header>

    <!-- Основной контент -->
    <div v-if="!categoryFilter" class="grid grid-cols-1 lg:grid-cols-4 gap-8">
      <!-- Левая колонка: главная новость -->
      <div class="lg:col-span-2 space-y-6">
        <article v-if="mainNews" class="group relative overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg transition hover:shadow-xl">
          <div class="aspect-[16/9] w-full overflow-hidden bg-gray-100">
            <img
              class="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
              :src="mainNews.imageUrl || '/placeholder-news.svg'"
              :alt="mainNews.title"
              loading="lazy"
            />
          </div>

          <div class="flex flex-col gap-4 p-6">
            <div class="flex items-center gap-2 text-sm text-gray-600">
              <span class="inline-flex items-center gap-1 rounded-md bg-gray-100 px-2 py-1 text-gray-700">
                <Tag class="h-3.5 w-3.5" /> {{ mainNews.category }}
              </span>
              <span class="inline-flex items-center gap-1">
                <CalendarDays class="h-3.5 w-3.5" /> {{ formatDate(mainNews.publishDate) }}
              </span>
            </div>

            <h2 class="text-2xl font-bold text-gray-900 line-clamp-3">
              {{ mainNews.title }}
            </h2>

            <p class="text-gray-600 line-clamp-4">
              {{ mainNews.summary }}
            </p>

            <div class="flex items-center justify-between">
              <div class="text-sm text-gray-500">Автор: {{ mainNews.author }}</div>
              <RouterLink
                :to="`/news/${mainNews.id}`"
                class="inline-flex items-center gap-2 rounded-md border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-gray-300 hover:bg-gray-50"
              >
                Читать полностью
                <ExternalLink class="h-4 w-4" />
              </RouterLink>
            </div>
          </div>
        </article>

        <!-- Сетка остальных новостей -->
        <div v-if="otherNews.length" class="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <transition-group name="slide-up" tag="div" class="contents">
            <NewsCard v-for="n in otherNews.slice(0, 4)" :key="n.id" :item="n" />
          </transition-group>
        </div>
      </div>

      <!-- Правая колонка: рубрики -->
      <div class="lg:col-span-2 space-y-6">
        <div v-for="cat in categories" :key="cat" class="bg-white rounded-xl border border-gray-200 p-4">
          <h3 class="text-lg font-semibold text-gray-900 mb-4">{{ cat }}</h3>
          <ul class="space-y-3">
            <li v-for="n in newsByCategory[cat]" :key="n.id">
              <RouterLink
                :to="`/news/${n.id}`"
                class="block group hover:bg-gray-50 rounded-lg p-3 transition"
              >
                <h4 class="font-medium text-gray-900 group-hover:text-gray-700 line-clamp-2">
                  {{ n.title }}
                </h4>
                <p class="text-sm text-gray-600 mt-1 line-clamp-2">
                  {{ n.summary }}
                </p>
                <time class="text-xs text-gray-500 mt-2 block">
                  {{ formatDate(n.publishDate) }}
                </time>
              </RouterLink>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Фильтр по рубрике: простая сетка новостей -->
    <div v-else-if="filteredNews.length" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <transition-group name="slide-up" tag="div" class="contents">
        <NewsCard v-for="n in filteredNews" :key="n.id" :item="n" />
      </transition-group>
    </div>

    <!-- Нет новостей -->
    <div v-else class="rounded-xl border border-dashed border-gray-300 bg-white p-12 text-center text-gray-500">
      <p class="text-lg">Пока нет опубликованных новостей{{ categoryFilter ? ` в рубрике "${categoryFilter}"` : '' }}.</p>
    </div>

    <!-- Статистика для админа -->
    <div v-if="store.isAdmin" class="text-center text-sm text-gray-500">
      Всего: {{ store.news.length }} • Опубликовано: {{ allPublished.length }}
    </div>
  </section>
</template>
