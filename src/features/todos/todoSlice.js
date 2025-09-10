import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
    todos: [],
    filter: "All",
    search: "",
}

const todosSlice = createSlice({
    name: "todo",
    initialState,
    reducers: {
        addTodo: {
            reducer(state, action) {
                state.todos.unshift(action.payload)
            },
            prepare({title, description = ""}) {
                return {
                    payload: {
                        id: nanoid(),
                        title,
                        description,
                        completed: false,
                        isEdit: false,
                        createdAt: new Date().toLocaleString(),
                    },
                }
            }
        },

        editTodo(state, action) {
            const {id, title, description} = action.payload
            const todo = state.todos.find((t) => t.id === id)
            if (todo) {
                if (title !== undefined) todo.title = title
                if (description !== undefined) todo.description = description
            }
        },

        toggleTodo(state, action) {
            const {id} = action.payload
            const todo = state.todos.find((t) => t.id === id)
            if (todo) todo.completed = !todo.completed
        },

        deleteTodo(state, action) {
            const {id} = action.payload
            state.todos = state.todos.filter((t) => t.id !== id)
        },

        clearCompleted(state) {
            state.todos = state.todos.filter((t) => !t.completed)
        },

        toggleIsEdit(state, action) {
            const {id} = action.payload
            const todo = state.todos.find((t) => t.id === id)
            if (todo) todo.isEdit = !todo.isEdit
        },

        setFilter(state, action) {
            state.filter = action.payload
        },

        setSearch(state, action) {
            state.search = action.payload
        },

        // utility to replace all todos (e.g. when loading from localStorage or server)
        replaceTodos(state, action) {
        state.todos = action.payload || []
        },
    }
})

export const {
    addTodo,
    editTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
    setFilter,
    setSearch,
    replaceTodos,
    toggleIsEdit,
} = todosSlice.actions

export const selectTodos = (state) => state.todos.todos

export const selectFilter = (state) => state.todos.filter

export const selectSearch = (state) => state.todos.search

export const selectVisibleTodos = (state) => {
    const {todos, filter, search} = state.todos
    const q = (search || "").trim().toLowerCase()

    return todos.filter((t) => {
        if (filter === "Completed" && !t.completed) return false
        if (filter === "In Progress" && t.completed) return false
        if (q) {
            const inTitle = t.title.toLowerCase().includes(q)
            const inDes = (t.description || "").toLowerCase().includes(q)
            return inTitle || inDes
        }
        return true
    })
}

export default todosSlice.reducer