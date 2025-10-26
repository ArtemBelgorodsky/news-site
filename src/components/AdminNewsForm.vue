<script setup>
import { reactive, computed, watch, toRaw } from 'vue'
import { useNewsStore } from '@/stores/news'
import { Check, X, CalendarDays, Image as ImageIcon, Tag, UserCircle, Type, FileText } from 'lucide-vue-next'

const props = defineProps({
  // Если передан объект — форма редактирования, иначе добавление
  item: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['save', 'cancel'])

// Доступ к стору (категории и т.д.)
const store = useNewsStore()

// Локальная форма; при редактировании заполняем полями записи
const form = reactive({
  title: '',
  summary: '',
  content: '',
  imageUrl: '',
  category: '',
  author: '',
  publishDate: '',
  isPublished: false,
})

// Инициализация/сброс полей при изменении входного item
watch(
  () => props.item,
  (val) => {
    if (val) {
      form.title = val.title ?? ''
      form.summary = val.summary ?? ''
      form.content = val.content ?? ''
      form.imageUrl = val.imageUrl ?? ''
      form.category = val.category ?? ''
      form.author = val.author ?? ''
      form.publishDate = val.publishDate ?? ''
      form.isPublished = !!val.isPublished
    } else {
      resetForm()
    }
  },
  { immediate: true }
)

function resetForm() {
  form.title = ''
  form.summary = ''
  form.content = ''
  form.imageUrl = ''
  form.category = ''
  form.author = 'Администратор'
  form.publishDate = new Date().toISOString()
  form.isPublished = false
}

const isEdit = computed(() => !!props.item)
const heading = computed(() => (isEdit.value ? 'Редактировать новость' : 'Добавить новость'))

// Валидация
const errors = reactive({
  title: '',
  content: '',
  category: '',
})

function validate() {
  errors.title = form.title.trim() ? '' : 'Укажите заголовок'
  errors.content = form.content.trim() ? '' : 'Введите текст новости'
  errors.category = form.category.trim() ? '' : 'Укажите категорию'
  return !errors.title && !errors.content && !errors.category
}

// Сохранение
function onSubmit() {
  if (!validate()) return
  // Собираем полезную нагрузку
  const payload = {
    title: form.title.trim(),
    summary: form.summary.trim(),
    content: form.content.trim(),
    imageUrl: form.imageUrl.trim() || '/placeholder-news.svg',
    category: form.category.trim() || 'Общее',
    author: form.author.trim() || 'Администратор',
    publishDate: form.publishDate || new Date().toISOString(),
    isPublished: !!form.isPublished,
  }
  emit('save', payload)
}

// Отмена
function onCancel() {
  emit('cancel')
}
</script>

<template>
  <div class="rounded-xl border border-gray-200 bg-white p-4 sm:p-6">
    <header class="mb-4 flex items-center justify-between">
      <h3 class="text-lg font-semibold">{{ heading }}</h3>
      <button
        type="button"
        class="inline-flex items-center gap-2 rounded-md border border-gray-200 px-3 py-1.5 text-sm text-gray-700 hover:border-gray-300 hover:bg-gray-50"
        @click="onCancel"
      >
        <X class="h-4 w-4" />
        Отмена
      </button>
    </header>

    <form class="grid grid-cols-1 gap-4" @submit.prevent="onSubmit">
      <!-- Заголовок -->
      <div>
        <label class="mb-1 flex items-center gap-2 text-sm font-medium text-gray-700">
          <Type class="h-4 w-4" />
          Заголовок
        </label>
        <input
          v-model="form.title"
          type="text"
          class="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-gray-900 focus:ring-gray-900"
          placeholder="Введите заголовок новости"
        />
        <p v-if="errors.title" class="mt-1 text-xs text-red-600">{{ errors.title }}</p>
      </div>

      <!-- Краткое описание -->
      <div>
        <label class="mb-1 flex items-center gap-2 text-sm font-medium text-gray-700">
          <FileText class="h-4 w-4" />
          Краткое описание
        </label>
        <textarea
          v-model="form.summary"
          rows="2"
          class="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-gray-900 focus:ring-gray-900"
          placeholder="Короткий лид, показывается в карточке"
        />
      </div>

      <!-- Полный текст -->
      <div>
        <label class="mb-1 flex items-center gap-2 text-sm font-medium text-gray-700">
          <FileText class="h-4 w-4" />
          Полный текст
        </label>
        <textarea
          v-model="form.content"
          rows="8"
          class="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-gray-900 focus:ring-gray-900"
          placeholder="Основной текст новости (можно разбивать по строкам)"
        />
        <p v-if="errors.content" class="mt-1 text-xs text-red-600">{{ errors.content }}</p>
      </div>

      <!-- Изображение -->
      <div>
        <label class="mb-1 flex items-center gap-2 text-sm font-medium text-gray-700">
          <ImageIcon class="h-4 w-4" />
          URL изображения
        </label>
        <input
          v-model="form.imageUrl"
          type="url"
          class="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-gray-900 focus:ring-gray-900"
          placeholder="/placeholder-news.svg"
        />
        <p class="mt-1 text-xs text-gray-500">Можно оставить пустым — подставится заглушка.</p>
      </div>

      <!-- Категория и автор -->
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label class="mb-1 flex items-center gap-2 text-sm font-medium text-gray-700">
            <Tag class="h-4 w-4" />
            Категория
          </label>
          <input
            v-model="form.category"
            type="text"
            list="categories"
            class="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-gray-900 focus:ring-gray-900"
            placeholder="Напр., Политика, Технологии"
          />
          <datalist id="categories">
            <option v-for="c in store.categories" :key="c" :value="c" />
          </datalist>
          <p v-if="errors.category" class="mt-1 text-xs text-red-600">{{ errors.category }}</p>
        </div>

        <div>
          <label class="mb-1 flex items-center gap-2 text-sm font-medium text-gray-700">
            <UserCircle class="h-4 w-4" />
            Автор
          </label>
          <input
            v-model="form.author"
            type="text"
            class="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-gray-900 focus:ring-gray-900"
            placeholder="Автор новости"
          />
        </div>
      </div>

      <!-- Дата публикации и статус -->
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label class="mb-1 flex items-center gap-2 text-sm font-medium text-gray-700">
            <CalendarDays class="h-4 w-4" />
            Дата публикации (ISO)
          </label>
          <input
            v-model="form.publishDate"
            type="text"
            class="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-gray-900 focus:ring-gray-900"
            placeholder="2025-10-25T10:30:00"
          />
          <p class="mt-1 text-xs text-gray-500">Можно оставить текущую дату/время.</p>
        </div>

        <div class="flex items-end">
          <label class="inline-flex items-center gap-2 text-sm text-gray-700">
            <input
              v-model="form.isPublished"
              type="checkbox"
              class="h-4 w-4 rounded border-gray-300 text-gray-900 focus:ring-gray-900"
            />
            Опубликовано
          </label>
        </div>
      </div>

      <!-- Действия -->
      <div class="flex items-center justify-end gap-3 pt-2">
        <button
          type="button"
          class="inline-flex items-center gap-2 rounded-md border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:border-gray-300 hover:bg-gray-50"
          @click="onCancel"
        >
          <X class="h-4 w-4" />
          Отмена
        </button>
        <button
          type="submit"
          class="inline-flex items-center gap-2 rounded-md border border-gray-900 bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 hover:border-gray-900"
        >
          <Check class="h-4 w-4" />
          Сохранить
        </button>
      </div>
    </form>
  </div>
</template>

<style scoped>
/* Визуал выполнен через Tailwind CSS */
</style>