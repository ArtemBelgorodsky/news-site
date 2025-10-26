<script setup>
import { RouterView } from 'vue-router'
import NavBar from '@/components/NavBar.vue'
</script>

<template>
  <div class="min-h-dvh bg-background text-secondary">
    <!-- Верхняя навигация с переключателем роли -->
    <NavBar />

    <!-- Контент страниц -->
    <main class="container mx-auto px-4 py-6">
      <RouterView v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </RouterView>
    </main>

    <!-- Подвал -->
    <footer class="border-t border-primary py-6 text-center text-sm">
      © 2025 Донская столица. г. Новочеркасск
    </footer>
  </div>
</template>

<style>
/* Базовые стили управляются Tailwind. Доп.глобальные стили можно добавить здесь при необходимости. */
</style>
