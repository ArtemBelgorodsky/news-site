<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useNewsStore } from '@/stores/news'
import LikeButton from '@/components/LikeButton.vue'
import CommentList from '@/components/CommentList.vue'
import CommentForm from '@/components/CommentForm.vue'
import { ArrowLeft, CalendarDays, Tag, UserCircle } from 'lucide-vue-next'

const props = defineProps({
  id: {
    type: [String, Number],
    required: true,
  },
})

const store = useNewsStore()

// Выбранная новость
const news = computed(() => store.getNewsById(props.id))
const notFound = computed(() => !news.value || !news.value.isPublished)
const isAuth = computed(() => store.isAuthenticated)

// Формат даты публикации
const dateLabel = computed(() => {
  if (!news.value) return ''
  try {
    return new Intl.DateTimeFormat('ru-RU', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(news.value.publishDate))
  } catch {
    return news.value.publishDate
  }
})

function onLikeNews() {
  try {
    store.likeNews(props.id)
  } catch (e) {
    console.warn(e?.message || e)
  }
}
</script>

<template>
  <section class="space-y-6">
    <transition name="scale-in" appear>
      <div>
    <div class="flex items-center justify-between">
      <RouterLink
        to="/"
        class="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900"
      >
        <ArrowLeft class="h-4 w-4" />
        Назад к новостям
      </RouterLink>
    </div>

    <div
      v-if="notFound"
      class="rounded-xl border border-dashed border-gray-300 bg-white p-8 text-center text-gray-600"
    >
      Новость не найдена или снята с публикации.
    </div>

    <article v-else class="space-y-6 p-5">
      <header class="space-y-3 m-4">
        <h1 class="text-2xl font-bold tracking-tight text-gray-900">
          {{ news.title }}
        </h1>
        <div class="flex flex-wrap items-center gap-3 text-sm text-gray-600">
          <span
            class="inline-flex items-center gap-1 rounded-md bg-gray-100 px-2 py-1 text-gray-700"
          >
            <Tag class="h-3.5 w-3.5" />
            {{ news.category }}
          </span>
          <span class="inline-flex items-center gap-1">
            <CalendarDays class="h-4 w-4" />
            {{ dateLabel }}
          </span>
          <span class="inline-flex items-center gap-1">
            <UserCircle class="h-4 w-4" />
            {{ news.author }}
          </span>
        </div>
      </header>

      <figure
        class="overflow-hidden rounded-xl border border-gray-200 bg-gray-100"
      >
        <img
          :src="news.imageUrl || '/placeholder-news.svg'"
          :alt="news.title"
          class="w-full object-cover"
          loading="lazy"
        />
      </figure>

      <div class="max-w-none text-gray-800 leading-relaxed space-y-4 m-5">
        <p v-for="(paragraph, idx) in (news.content || '').split('\n')" :key="idx">
          {{ paragraph }}
        </p>
      </div>

      <!-- Лайк новости: полностью скрыт для гостей -->
      <div v-if="isAuth" class="flex items-center justify-start m-5">
        <LikeButton
          :count="news.likes || 0"
          title="Нравится новость"
          @click="onLikeNews"
        />
      </div>

      <div
        v-else
        class="rounded-lg border border-dashed border-gray-300 bg-white p-6 text-center text-gray-600 m-5"
      >
        Чтобы ставить лайки и видеть комментарии, войдите в систему.
      </div>

      <!-- Комментарии и форма доступны только авторизованным -->
      <section v-if="isAuth" class="space-y-6 m-5">
        <CommentList :news-id="id" />
        <CommentForm :news-id="id" />
      </section>
    </article>
      </div>
    </transition>
  </section>
</template>

<style scoped>
/* Стили выполнены через Tailwind */
</style>