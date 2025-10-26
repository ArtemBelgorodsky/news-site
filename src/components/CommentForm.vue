<script setup>
import { ref, computed } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { useNewsStore } from '@/stores/news'
import { Send, LogIn, MessageSquarePlus } from 'lucide-vue-next'

const props = defineProps({
  newsId: {
    type: [Number, String],
    required: true,
  },
})

const emit = defineEmits(['submitted'])

const store = useNewsStore()
const router = useRouter()

const isAuth = computed(() => store.isAuthenticated)
const authorLabel = computed(() => {
  if (store.currentUser?.role === 'admin') return 'Администратор'
  if (store.currentUser?.role === 'user') return 'Пользователь'
  return 'Гость'
})

const content = ref('')
const pending = ref(false)
const error = ref('')

async function onSubmit() {
  if (!isAuth.value) {
    router.push({ name: 'login', query: { redirect: `/news/${props.newsId}` } })
    return
  }
  if (!content.value.trim()) return
  pending.value = true
  error.value = ''
  try {
    store.addComment({
      newsId: props.newsId,
      author: authorLabel.value,
      content: content.value,
    })
    content.value = ''
    emit('submitted')
  } catch (e) {
    error.value = e?.message || 'Ошибка добавления комментария'
    // В проде — показать тост; здесь ограничимся сообщением.
    console.warn(e)
  } finally {
    pending.value = false
  }
}
</script>

<template>
  <section class="space-y-3">
    <header class="flex items-center gap-2">
      <MessageSquarePlus class="h-5 w-5" />
      <h3 class="text-base font-semibold">Добавить комментарий</h3>
    </header>

    <div v-if="!isAuth" class="rounded-lg border border-dashed border-gray-300 bg-white p-6 text-center">
      <p class="text-gray-600">Комментировать могут только авторизованные пользователи.</p>
      <RouterLink
        to="/login"
        class="mt-3 inline-flex items-center gap-2 rounded-md border border-gray-200 px-3 py-1.5 text-sm font-medium text-gray-700 hover:border-gray-300 hover:bg-gray-50"
      >
        <LogIn class="h-4 w-4" />
        Войти
      </RouterLink>
    </div>

    <form v-else class="space-y-3" @submit.prevent="onSubmit">
      <div class="text-xs text-gray-500">
        От имени: <span class="font-medium text-gray-700">{{ authorLabel }}</span>
      </div>

      <textarea
        v-model="content"
        rows="4"
        class="block w-full rounded-lg border border-gray-300 bg-white p-3 text-sm text-gray-900 placeholder:text-gray-400 shadow-sm focus:border-gray-900 focus:ring-gray-900"
        placeholder="Напишите ваш комментарий..."
      />

      <div class="flex items-center justify-between">
        <p v-if="error" class="text-sm text-red-600">{{ error }}</p>
        <div class="grow"></div>
        <button
          type="submit"
          :disabled="pending || !content.trim()"
          class="inline-flex items-center gap-2 rounded-md border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-gray-300 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60"
          :aria-busy="pending"
        >
          <Send class="h-4 w-4" />
          Отправить
        </button>
      </div>
    </form>
  </section>
</template>

<style scoped>
/* Стили выполнены через Tailwind */
</style>