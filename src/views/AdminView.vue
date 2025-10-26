<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useNewsStore } from '@/stores/news'
import AdminNewsForm from '@/components/AdminNewsForm.vue'
import { Plus, Pencil, Trash2, Eye, EyeOff, ArrowLeft } from 'lucide-vue-next'

const store = useNewsStore()

// Состояние формы
const isAdding = ref(false)
const editingId = ref(null)

const editingItem = computed(() => {
  if (editingId.value == null) return null
  return store.getNewsById(editingId.value)
})

// Сортируем новости по дате (свежие сверху)
const list = computed(() => {
  return [...store.news].sort(
    (a, b) => new Date(b.publishDate) - new Date(a.publishDate)
  )
})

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

function onAdd() {
  isAdding.value = true
  editingId.value = null
}

function onEdit(id) {
  editingId.value = Number(id)
  isAdding.value = false
}

function onCancelForm() {
  isAdding.value = false
  editingId.value = null
}

function onSaveForm(payload) {
  if (isAdding.value) {
    store.addNews(payload)
    isAdding.value = false
  } else if (editingId.value != null) {
    store.updateNews(editingId.value, payload)
    editingId.value = null
  }
}

function onTogglePublish(id) {
  store.togglePublish(id)
}

function onDelete(id) {
  const n = store.getNewsById(id)
  const title = n?.title ? `«${n.title}»` : 'эту новость'
  if (confirm(`Удалить ${title}? Действие необратимо.`)) {
    store.deleteNews(id)
    if (editingId.value === id) editingId.value = null
  }
}
</script>

<template>
  <section class="space-y-6">
    <div class="flex items-center justify-between">
      <div class="space-y-1">
        <h1 class="text-2xl font-bold tracking-tight">Панель администратора</h1>
        <p class="text-sm text-gray-600">
          Управление новостями: добавление, редактирование, публикация
        </p>
      </div>

      <div class="flex items-center gap-2">
        <RouterLink
          to="/"
          class="inline-flex items-center gap-2 rounded-md border border-gray-200 px-3 py-1.5 text-sm text-gray-700 hover:border-gray-300 hover:bg-gray-50"
        >
          <ArrowLeft class="h-4 w-4" />
          На главную
        </RouterLink>

        <button
          type="button"
          class="inline-flex items-center gap-2 rounded-md border border-gray-900 bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 hover:border-gray-900"
          @click="onAdd"
        >
          <Plus class="h-4 w-4" />
          Добавить новость
        </button>
      </div>
    </div>

    <!-- Форма добавления/редактирования -->
    <div v-if="isAdding || editingItem" class="space-y-4">
      <AdminNewsForm
        :item="editingItem"
        @save="onSaveForm"
        @cancel="onCancelForm"
      />
    </div>

    <!-- Сводка -->
    <div class="flex items-center gap-4 text-sm text-gray-600">
      <span>Всего: <span class="font-medium text-gray-800">{{ store.news.length }}</span></span>
      <span>Опубликовано: <span class="font-medium text-gray-800">{{ store.publishedNews.length }}</span></span>
      <span>Черновики: <span class="font-medium text-gray-800">{{ store.news.length - store.publishedNews.length }}</span></span>
    </div>

    <!-- Таблица новостей -->
    <div class="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200 text-sm">
          <thead class="bg-gray-50 text-left text-gray-600">
            <tr>
              <th class="px-4 py-3 font-medium">Заголовок</th>
              <th class="px-4 py-3 font-medium">Категория</th>
              <th class="px-4 py-3 font-medium">Дата</th>
              <th class="px-4 py-3 font-medium">Статус</th>
              <th class="px-4 py-3 font-medium text-right">Действия</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100">
            <tr v-for="n in list" :key="n.id" class="hover:bg-gray-50">
              <td class="px-4 py-3">
                <div class="line-clamp-1 font-medium text-gray-900">
                  {{ n.title }}
                </div>
                <div class="text-xs text-gray-500 line-clamp-1">
                  Автор: {{ n.author }}
                </div>
              </td>
              <td class="px-4 py-3">
                <span class="inline-flex items-center gap-1 rounded-md bg-gray-100 px-2 py-1 text-gray-700">
                  {{ n.category }}
                </span>
              </td>
              <td class="px-4 py-3 text-gray-600">
                {{ formatDate(n.publishDate) }}
              </td>
              <td class="px-4 py-3">
                <span
                  :class="[
                    'inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium',
                    n.isPublished
                      ? 'bg-green-50 text-green-700 border border-green-200'
                      : 'bg-yellow-50 text-yellow-700 border border-yellow-200',
                  ]"
                >
                  <span
                    :class="[
                      'inline-block h-2 w-2 rounded-full',
                      n.isPublished ? 'bg-green-500' : 'bg-yellow-500',
                    ]"
                  />
                  {{ n.isPublished ? 'Опубликована' : 'Черновик' }}
                </span>
              </td>
              <td class="px-4 py-3">
                <div class="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    class="inline-flex items-center gap-2 rounded-md border border-gray-200 px-3 py-1.5 text-gray-700 hover:border-gray-300 hover:bg-gray-50"
                    @click="onEdit(n.id)"
                    title="Редактировать"
                  >
                    <Pencil class="h-4 w-4" />
                    <span class="hidden sm:inline">Редактировать</span>
                  </button>

                  <button
                    type="button"
                    class="inline-flex items-center gap-2 rounded-md border border-gray-200 px-3 py-1.5 text-gray-700 hover:border-gray-300 hover:bg-gray-50"
                    @click="onTogglePublish(n.id)"
                    :title="n.isPublished ? 'Снять с публикации' : 'Опубликовать'"
                  >
                    <EyeOff v-if="n.isPublished" class="h-4 w-4" />
                    <Eye v-else class="h-4 w-4" />
                    <span class="hidden sm:inline">
                      {{ n.isPublished ? 'Снять' : 'Опубликовать' }}
                    </span>
                  </button>

                  <button
                    type="button"
                    class="inline-flex items-center gap-2 rounded-md border border-red-200 px-3 py-1.5 text-red-700 hover:border-red-300 hover:bg-red-50"
                    @click="onDelete(n.id)"
                    title="Удалить"
                  >
                    <Trash2 class="h-4 w-4" />
                    <span class="hidden sm:inline">Удалить</span>
                  </button>
                </div>
              </td>
            </tr>

            <tr v-if="list.length === 0">
              <td colspan="5" class="px-4 py-8 text-center text-gray-600">
                Новостей пока нет.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Визуал собран на Tailwind */
</style>