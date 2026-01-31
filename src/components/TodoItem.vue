<script setup lang="ts">
import { ref } from 'vue'
import type { Todo } from '@/composables/useTodos'

interface Props {
  todo: Todo
}

interface Emits {
  (e: 'toggle', id: string): void
  (e: 'edit', id: string, text: string): void
  (e: 'delete', id: string): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const isEditing = ref(false)
const editText = ref('')

const startEdit = () => {
  isEditing.value = true
  editText.value = props.todo.text
}

const saveEdit = () => {
  if (editText.value.trim()) {
    emit('edit', props.todo.id, editText.value)
  }
  isEditing.value = false
}

const cancelEdit = () => {
  isEditing.value = false
  editText.value = ''
}
</script>

<template>
  <div
    class="group flex items-center gap-3 p-4 bg-card rounded-lg border border-border transition-all hover:border-primary/30 hover:shadow-md"
  >
    <!-- Checkbox -->
    <div class="shrink-0">
      <label class="relative flex items-center cursor-pointer">
        <input
          type="checkbox"
          :checked="todo.completed"
          @change="emit('toggle', todo.id)"
          class="w-5 h-5 rounded border-2 border-muted-foreground appearance-none cursor-pointer transition-all checked:bg-primary checked:border-primary focus:ring-2 focus:ring-primary/20 focus:ring-offset-2 focus:ring-offset-background"
        />
        <svg
          v-if="todo.completed"
          class="absolute w-5 h-5 pointer-events-none text-primary-foreground"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="3"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </label>
    </div>

    <!-- Texto da tarefa ou input de edição -->
    <div class="flex-1 min-w-0">
      <input
        v-if="isEditing"
        v-model="editText"
        @keyup.enter="saveEdit"
        @keyup.escape="cancelEdit"
        @blur="saveEdit"
        type="text"
        class="w-full px-3 py-1 bg-background border border-input rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
        autofocus
      />
      <p
        v-else
        @dblclick="startEdit"
        :class="[
          'text-base transition-all cursor-pointer select-none',
          todo.completed ? 'line-through text-muted-foreground opacity-60' : 'text-foreground',
        ]"
      >
        {{ todo.text }}
      </p>
    </div>

    <!-- Botões de ação -->
    <div
      class="shrink-0 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity"
    >
      <!-- Botão Editar -->
      <button
        v-if="!isEditing && !todo.completed"
        @click="startEdit"
        class="p-2 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-md transition-colors"
        title="Editar tarefa"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="w-4 h-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
        </svg>
      </button>

      <!-- Botão Deletar -->
      <button
        @click="emit('delete', todo.id)"
        class="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-md transition-colors"
        title="Deletar tarefa"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="w-4 h-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <polyline points="3 6 5 6 21 6" />
          <path
            d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"
          />
          <line x1="10" y1="11" x2="10" y2="17" />
          <line x1="14" y1="11" x2="14" y2="17" />
        </svg>
      </button>
    </div>
  </div>
</template>
