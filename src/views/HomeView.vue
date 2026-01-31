<script setup lang="ts">
import ThemeToggle from '@/components/ThemeToggle.vue'
import TodoList from '@/components/TodoList.vue'
</script>

<template>
  <main class="min-h-screen p-4 md:p-8">
    <div class="max-w-5xl mx-auto">
      <div class="flex items-center justify-end mb-8">
        <ThemeToggle />
      </div>

      <TodoList />
    </div>
  </main>
</template>
