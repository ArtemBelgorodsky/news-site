<script setup>
import { computed } from 'vue'
import { useNewsStore } from '@/stores/news'
import LikeButton from '@/components/LikeButton.vue'
import { MessageSquare, UserCircle } from 'lucide-vue-next'

const props = defineProps({
  newsId: {
    type: [Number, String],
    required: true,
  },
})

const store = useNewsStore()
const isAuth = computed(() => store.isAuthenticated)

// Список комментариев к новости
const comments = computed(() => store.commentsByNewsId(props.newsId))

function onLikeComment(id) {
  try {
    store.likeComment(id)
  } catch (e) {
    // В проде — показать тост/уведомление. Здесь — без всплывающих окон.
    console.warn(e?.message || e)
  }
}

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
  <section class="space-y-4">
    <header class="flex items-center gap-2">
      <MessageSquare class="h-5 w-5" />
      <h2 class="text-lg font-semibold">Комментарии</h2>
      <span class="ml-2 text-sm text-gray-500">({{ comments.length }})</span>
    </header>

    <!-- Для гостей скрываем список и лайки -->
    <div v-if="!isAuth" class="rounded-lg border border-dashed border-gray-300 bg-white p-6 text-center text-gray-600">
      Комментарии доступны только после входа.
    </div>

    <ul v-else class="space-y-4">
      <li
        v-for="c in comments"
        :key="c.id"
        class="rounded-xl border border-gray-200 bg-white p-4"
      >
        <div class="flex items-start justify-between gap-4">
          <div class="min-w-0">
            <div class="flex items-center gap-2 text-sm text-gray-600">
              <UserCircle class="h-4 w-4" />
              <span class="font-medium text-gray-800">{{ c.author }}</span>
              <span class="text-gray-400">•</span>
              <time :datetime="c.date">{{ formatDate(c.date) }}</time>
            </div>
            <p class="mt-2 text-gray-800">
              {{ c.content }}
            </p>
          </div>

          <LikeButton
            :count="c.likes || 0"
            size="sm"
            title="Лайкнуть комментарий"
            @click="onLikeComment(c.id)"
          />
        </div>
      </li>

      <li v-if="comments.length === 0" class="rounded-lg border border-dashed border-gray-300 bg-white p-6 text-center text-gray-600">
        Пока нет комментариев — станьте первым!
      </li>
    </ul>
  </section>
</template>

<style scoped>
/* Вся стилизация через Tailwind */
</style>