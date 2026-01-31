<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useTodos } from '@/composables/useTodos'
import TodoItem from './TodoItem.vue'

const {
  todos,
  loadTodos,
  addTodo,
  toggleTodo,
  editTodo,
  deleteTodo,
  clearCompleted,
  totalTodos,
  completedTodos,
  activeTodos,
} = useTodos()

const newTodoText = ref('')
const filter = ref<'all' | 'active' | 'completed'>('all')

onMounted(() => {
  loadTodos()
})

const addNewTodo = () => {
  if (newTodoText.value.trim()) {
    addTodo(newTodoText.value)
    newTodoText.value = ''
  }
}

const filteredTodos = computed(() => {
  switch (filter.value) {
    case 'active':
      return todos.value.filter((t) => !t.completed)
    case 'completed':
      return todos.value.filter((t) => t.completed)
    default:
      return todos.value
  }
})
</script>

<template>
  <div class="max-w-3xl mx-auto">
    <!-- Cabeçalho -->
    <div class="text-center mb-8">
      <h1
        class="text-5xl font-bold mb-2 bg-linear-to-r from-primary to-primary/60 bg-clip-text text-transparent"
      >
        Minhas Tarefas
      </h1>
      <p class="text-muted-foreground">Organize suas atividades de forma simples e intuitiva</p>
    </div>

    <!-- Input para adicionar nova tarefa -->
    <div class="mb-6">
      <form @submit.prevent="addNewTodo" class="flex gap-3">
        <input
          v-model="newTodoText"
          type="text"
          placeholder="Adicione uma nova tarefa..."
          class="flex-1 px-4 py-3 bg-card border border-input rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
        />
        <button
          type="submit"
          class="px-6 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:ring-offset-2 focus:ring-offset-background active:scale-95 transition-transform"
        >
          Adicionar
        </button>
      </form>
    </div>

    <!-- Estatísticas -->
    <div class="grid grid-cols-3 gap-4 mb-6">
      <div class="bg-card border border-border rounded-lg p-4 text-center">
        <div class="text-2xl font-bold text-foreground">{{ totalTodos }}</div>
        <div class="text-sm text-muted-foreground">Total</div>
      </div>
      <div class="bg-card border border-border rounded-lg p-4 text-center">
        <div class="text-2xl font-bold text-primary">{{ activeTodos }}</div>
        <div class="text-sm text-muted-foreground">Ativas</div>
      </div>
      <div class="bg-card border border-border rounded-lg p-4 text-center">
        <div class="text-2xl font-bold text-chart-2">{{ completedTodos }}</div>
        <div class="text-sm text-muted-foreground">Concluídas</div>
      </div>
    </div>

    <!-- Filtros -->
    <div class="flex items-center justify-between mb-6">
      <div class="flex gap-2 bg-card border border-border rounded-lg p-1">
        <button
          @click="filter = 'all'"
          :class="[
            'px-4 py-2 rounded-md text-sm font-medium transition-all',
            filter === 'all'
              ? 'bg-primary text-primary-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground hover:bg-muted',
          ]"
        >
          Todas
        </button>
        <button
          @click="filter = 'active'"
          :class="[
            'px-4 py-2 rounded-md text-sm font-medium transition-all',
            filter === 'active'
              ? 'bg-primary text-primary-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground hover:bg-muted',
          ]"
        >
          Ativas
        </button>
        <button
          @click="filter = 'completed'"
          :class="[
            'px-4 py-2 rounded-md text-sm font-medium transition-all',
            filter === 'completed'
              ? 'bg-primary text-primary-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground hover:bg-muted',
          ]"
        >
          Concluídas
        </button>
      </div>

      <button
        v-if="completedTodos > 0"
        @click="clearCompleted"
        class="px-4 py-2 text-sm font-medium text-destructive hover:text-destructive-foreground hover:bg-destructive rounded-lg transition-colors"
      >
        Limpar concluídas
      </button>
    </div>

    <!-- Lista de tarefas -->
    <div class="space-y-3 overflow-hidden">
      <TransitionGroup name="list">
        <TodoItem
          v-for="todo in filteredTodos"
          :key="todo.id"
          :todo="todo"
          @toggle="toggleTodo"
          @edit="editTodo"
          @delete="deleteTodo"
        />
      </TransitionGroup>

      <!-- Mensagem quando não há tarefas -->
      <div
        v-if="filteredTodos.length === 0"
        class="text-center py-12 bg-card border border-dashed border-border rounded-lg"
      >
        <svg
          class="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M9 11l3 3L22 4" />
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
        </svg>
        <p class="text-muted-foreground text-lg">
          {{
            filter === 'all'
              ? 'Nenhuma tarefa ainda'
              : filter === 'active'
                ? 'Nenhuma tarefa ativa'
                : 'Nenhuma tarefa concluída'
          }}
        </p>
        <p class="text-muted-foreground text-sm mt-2">
          {{ filter === 'all' ? 'Adicione uma nova tarefa para começar!' : '' }}
        </p>
      </div>
    </div>

    <!-- Dica de duplo clique -->
    <p class="text-center text-xs text-muted-foreground mt-6">
      Dica: Clique duas vezes em uma tarefa para editá-la
    </p>
  </div>
</template>

<style scoped>
/* Animações para a lista */
.list-move {
  transition: all 0.3s ease;
}

.list-enter-active {
  transition: all 0.3s ease;
}

.list-leave-active {
  transition: all 0.3s ease;
  max-width: 100%;
}

.list-enter-from {
  opacity: 0;
  transform: translateY(-10px);
}

.list-leave-to {
  opacity: 0;
  height: 0;
  margin-top: 0;
  margin-bottom: 0;
  padding-top: 0;
  padding-bottom: 0;
  transform: scale(0.8);
}
</style>
