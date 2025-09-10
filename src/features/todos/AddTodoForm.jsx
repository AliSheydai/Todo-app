import { useState } from "react"
import { useDispatch } from "react-redux"
import { addTodo } from "./todoSlice"

const AddTodoForm = () => {
  const dispatch = useDispatch()
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")

  const isEnable = title.trim()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    dispatch(addTodo({title, description}))
    setTitle("")
    setDescription("")
  }

  return (
    <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-200">
      <h2 className="text-xl font-medium mb-6 md:text-2xl">Add New Task</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input 
          type="text"
          placeholder="Task Title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="outline-none focus:ring-2 focus:ring-blue-600 py-2 px-4 bg-gray-100 rounded-xl transition-all duration-300"
        />
        <textarea
          rows={4} 
          type="text"
          placeholder="Task description(optional)..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="outline-none focus:ring-2 focus:ring-blue-600 py-2 px-4 bg-gray-100 rounded-xl transition-all duration-300"
        />
        <div className="flex justify-end">
          <button type="submit" className={`rounded-xl border-2 p-2 mt-6 text-white w-32 font-medium ${isEnable ? "bg-blue-600 cursor-pointer border-blue-600 hover:bg-white hover:text-blue-600 transition-all duration-300" : "bg-blue-300 cursor-not-allowed transition-opacity duration-300 hover:opacity-90"}`}>Add Task</button> 
        </div>
      </form>
    </div>
  )
}

export default AddTodoForm
