import { ref, computed } from 'vue'

export interface Todo {
  id: string
  text: string
  completed: boolean
  createdAt: Date
}

const todos = ref<Todo[]>([])

export function useTodos() {
  // Carregar todos do localStorage ao iniciar
  const loadTodos = () => {
    const saved = localStorage.getItem('todos')
    if (saved) {
      const parsed = JSON.parse(saved)
      todos.value = parsed.map((todo: any) => ({
        ...todo,
        createdAt: new Date(todo.createdAt)
      }))
    }
  }

  // Salvar todos no localStorage
  const saveTodos = () => {
    localStorage.setItem('todos', JSON.stringify(todos.value))
  }

  // Adicionar nova tarefa
  const addTodo = (text: string) => {
    if (!text.trim()) return

    const newTodo: Todo = {
      id: Date.now().toString(),
      text: text.trim(),
      completed: false,
      createdAt: new Date()
    }

    todos.value.unshift(newTodo)
    saveTodos()
  }

  // Alternar status de conclusão
  const toggleTodo = (id: string) => {
    const todo = todos.value.find(t => t.id === id)
    if (todo) {
      todo.completed = !todo.completed
      saveTodos()
    }
  }

  // Editar texto da tarefa
  const editTodo = (id: string, newText: string) => {
    const todo = todos.value.find(t => t.id === id)
    if (todo && newText.trim()) {
      todo.text = newText.trim()
      saveTodos()
    }
  }

  // Deletar tarefa
  const deleteTodo = (id: string) => {
    todos.value = todos.value.filter(t => t.id !== id)
    saveTodos()
  }

  // Limpar tarefas concluídas
  const clearCompleted = () => {
    todos.value = todos.value.filter(t => !t.completed)
    saveTodos()
  }

  // Computed properties para estatísticas
  const totalTodos = computed(() => todos.value.length)
  const completedTodos = computed(() => todos.value.filter(t => t.completed).length)
  const activeTodos = computed(() => todos.value.filter(t => !t.completed).length)

  return {
    todos,
    loadTodos,
    addTodo,
    toggleTodo,
    editTodo,
    deleteTodo,
    clearCompleted,
    totalTodos,
    completedTodos,
    activeTodos
  }
}
