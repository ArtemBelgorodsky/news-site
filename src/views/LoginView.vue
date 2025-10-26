<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useNewsStore } from '@/stores/news'
import { LogIn, Shield, UserCircle, AlertCircle } from 'lucide-vue-next'

const route = useRoute()
const router = useRouter()
const store = useNewsStore()

// Куда возвращать пользователя после входа
const redirectTo = computed(() => (route.query.redirect ? String(route.query.redirect) : '/'))

// Форма входа
const username = ref('')
const password = ref('')
const error = ref('')
const pending = ref(false)

// Текущий пользователь
const currentUser = computed(() => store.currentUser)
const isLoggedIn = computed(() => !!store.currentUser)

// Вход
async function onLogin() {
  if (!username.value.trim() || !password.value.trim()) {
    error.value = 'Введите логин и пароль'
    return
  }

  pending.value = true
  error.value = ''

  try {
    await store.login({
      username: username.value.trim(),
      password: password.value.trim(),
    })
    router.push(redirectTo.value)
  } catch (e) {
    error.value = e?.message || 'Ошибка авторизации'
  } finally {
    pending.value = false
  }
}

// Выход
function onLogout() {
  store.logout()
  username.value = ''
  password.value = ''
  error.value = ''
}

// Быстрый вход для демонстрации
function quickLogin(role) {
  const creds = role === 'admin'
    ? { username: 'admin', password: 'admin123' }
    : { username: 'user', password: 'user123' }

  username.value = creds.username
  password.value = creds.password
  onLogin()
}
</script>

<template>
  <section class="mx-auto max-w-md">
    <div class="mb-6 text-center space-y-2">
      <div class="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gray-900 text-white">
        <LogIn class="h-6 w-6" />
      </div>
      <h1 class="text-2xl font-bold tracking-tight">
        {{ isLoggedIn ? 'Профиль' : 'Вход' }}
      </h1>
      <p class="text-sm text-gray-600">
        {{ isLoggedIn ? 'Вы авторизованы в системе' : 'Введите логин и пароль для входа' }}
      </p>
      <p v-if="route.query.redirect" class="text-xs text-gray-500">
        После входа вы будете перенаправлены на: <span class="font-medium text-gray-700">{{ redirectTo }}</span>
      </p>
    </div>

    <div class="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <!-- Профиль авторизованного пользователя -->
      <div v-if="isLoggedIn" class="space-y-4">
        <div class="text-center">
          <div class="inline-flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
            <UserCircle class="h-8 w-8 text-gray-600" />
          </div>
          <h3 class="mt-2 font-semibold text-gray-900">{{ currentUser.username }}</h3>
          <p class="text-sm text-gray-600">
            {{ currentUser.role === 'admin' ? 'Администратор' : 'Пользователь' }}
          </p>
        </div>

        <div class="flex gap-3">
          <RouterLink
            to="/"
            class="flex-1 inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:border-gray-300 hover:bg-gray-50"
          >
            На главную
          </RouterLink>
          <button
            type="button"
            class="flex-1 inline-flex items-center justify-center gap-2 rounded-lg border border-red-200 px-4 py-2.5 text-sm font-medium text-red-700 hover:border-red-300 hover:bg-red-50"
            @click="onLogout"
          >
            Выйти
          </button>
        </div>
      </div>

      <!-- Форма входа -->
      <form v-else class="space-y-4" @submit.prevent="onLogin">
        <div>
          <label for="username" class="block text-sm font-medium text-gray-700 mb-1">
            Логин
          </label>
          <input
            id="username"
            v-model="username"
            type="text"
            class="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm shadow-sm focus:border-gray-900 focus:ring-gray-900"
            placeholder="Введите логин"
            required
          />
        </div>

        <div>
          <label for="password" class="block text-sm font-medium text-gray-700 mb-1">
            Пароль
          </label>
          <input
            id="password"
            v-model="password"
            type="password"
            class="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm shadow-sm focus:border-gray-900 focus:ring-gray-900"
            placeholder="Введите пароль"
            required
          />
        </div>

        <div v-if="error" class="flex items-center gap-2 text-sm text-red-600">
          <AlertCircle class="h-4 w-4" />
          {{ error }}
        </div>

        <button
          type="submit"
          :disabled="pending"
          class="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-gray-900 bg-gray-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-60"
        >
          <LogIn class="h-4 w-4" />
          {{ pending ? 'Вход...' : 'Войти' }}
        </button>

        <!-- Быстрый вход для демонстрации -->
        <div class="pt-4 border-t border-gray-200">
          <p class="text-xs text-gray-500 text-center mb-3">Демо-аккаунты:</p>
             <p class="text-xs text-gray-400 text-center mt-2">
            user/user123 • admin/admin123
          </p>
          
       
        </div>
      </form>
    </div>
  </section>
</template>

<style scoped>
/* Визуал на Tailwind */
</style>