import Header from "./components/Header"
import AddTodoForm from "./features/todos/AddTodoForm"
import TodoControls from "./features/todos/TodoControls"
import TodoList from "./features/todos/TodoList"

function App() {

  return (
    <div className="bg-gray-100">
      <Header />
      <main className="py-8 px-8 md:px-32 bg-gray-100 h-screen flex flex-col gap-8">
        <AddTodoForm />   
        <TodoControls />
        <TodoList />
      </main>
    </div>
  )
}

export default App
