<script setup>
// Навбар с рубриками (категориями) и профилем/входом справа
// Иконки: lucide-vue-next, стили: Tailwind CSS

import { computed } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useNewsStore } from '@/stores/news'

// Иконки lucide
import {
  Newspaper,
  Home,
  Shield,
  UserCircle,
  LogIn,
} from 'lucide-vue-next'

const store = useNewsStore()
const router = useRouter()

// Категории для рубрик
const categories = computed(() => store.categories)

// Читабельная подпись роли
const roleLabel = computed(() => {
  if (store.currentUser?.role === 'admin') return 'Администратор'
  if (store.currentUser?.role === 'user') return 'Пользователь'
  return 'Гость'
})

// Переход к логину
function goToLogin() {
  router.push('/login')
}
</script>

<template>
  <header class="border-b border-primary bg-white sticky top-0 z-40">
    <div class="container mx-auto px-4">
      <div class="flex items-center justify-between h-16">
        <!-- Лого/бренд -->
        <RouterLink
          to="/"
          class="inline-flex items-center gap-2 text-gray-900 hover:text-gray-700"
        >
          <Newspaper class="w-6 h-6" />
          <span class="font-semibold tracking-tight">Донская столица</span>
        </RouterLink>

        <!-- Рубрики (категории) -->
        <nav class="hidden md:flex items-center gap-1">
          <RouterLink
            to="/"
            class="inline-flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-secondary hover:bg-background transition"
          >
            <Home class="w-4 h-4" />
            <span>Главная</span>
          </RouterLink>

          <RouterLink
            v-for="cat in categories"
            :key="cat"
            :to="`/?category=${encodeURIComponent(cat)}`"
            class="inline-flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-secondary hover:bg-background transition"
          >
            <span>{{ cat }}</span>
          </RouterLink>

          <RouterLink
            v-if="store.isAdmin"
            to="/admin"
            class="inline-flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-secondary hover:bg-background transition"
          >
            <Shield class="w-4 h-4" />
            <span>Админ панель</span>
          </RouterLink>
        </nav>

        <!-- Профиль/вход -->
        <div class="flex items-center gap-3">
          <button
            type="button"
            class="inline-flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-secondary hover:bg-background transition"
            @click="goToLogin"
          >
            <UserCircle class="w-4 h-4" />
            <span class="hidden sm:inline">{{ roleLabel }}</span>
            <LogIn class="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
/* Дополнительная мелкая полировка под светлую тему */
</style>