<script setup>
import { computed } from 'vue'
import { Heart } from 'lucide-vue-next'

const props = defineProps({
  count: {
    type: Number,
    default: 0,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  pressed: {
    // визуальное состояние "нажато" (если нужно подсветить)
    type: Boolean,
    default: false,
  },
  size: {
    // sm | md
    type: String,
    default: 'md',
  },
  title: {
    type: String,
    default: 'Нравится',
  },
})

const emit = defineEmits(['click'])

const classes = computed(() => {
  const base =
    'inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-sm font-medium transition'
  const enabled =
    'border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50'
  const disabled = 'border-gray-200 text-gray-400 bg-gray-50 cursor-not-allowed'
  const active =
    'border-pink-200 bg-pink-50 text-pink-700 hover:border-pink-300 hover:bg-pink-100'
  return [
    base,
    props.disabled ? disabled : props.pressed ? active : enabled,
    props.size === 'sm' ? 'text-xs px-2 py-1' : '',
  ]
})
</script>

<template>
  <button
    type="button"
    :class="classes"
    :disabled="disabled"
    :aria-pressed="pressed"
    :title="disabled ? 'Доступно только авторизованным' : title"
    @click="!disabled && emit('click')"
  >
    <Heart
      :class="[
        'h-4 w-4',
        pressed ? 'fill-pink-500 stroke-pink-600' : 'stroke-current',
      ]"
    />
    <span class="tabular-nums">{{ count }}</span>
  </button>
</template>

<style scoped>
/* Вся стилизация через Tailwind */
</style>