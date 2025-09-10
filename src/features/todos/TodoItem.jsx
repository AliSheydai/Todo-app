import { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleTodo, deleteTodo, toggleIsEdit, editTodo } from "./todoSlice";
import { FiTrash2, FiCheck, FiEdit3 } from "react-icons/fi";

const TodoItem = ({ todo }) => {
  const dispatch = useDispatch();
  const [title, setTitle] = useState(todo.title);
  const [description, setDescription] = useState(todo.description);

  const handleSave = (e) => {
    e.preventDefault();
    if (!title.trim()) return
    dispatch(editTodo({ id: todo.id, title, description }));
    dispatch(toggleIsEdit({ id: todo.id }));
  };

  return (
    <li className="bg-white p-8 rounded-xl shadow-lg border border-gray-200">
      {todo.isEdit ? (
        <form onSubmit={handleSave} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Title Task..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="bg-gray-50 py-2 px-4 rounded-lg outline-none border-2 border-gray-100 focus:ring-2 focus:ring-blue-600 transition-all duration-300"
          />
          <textarea
            rows={3}
            placeholder="Task Description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="bg-gray-50 py-2 px-4 rounded-lg outline-none border-2 border-gray-100 focus:ring-2 focus:ring-blue-600 transition-all duration-300 mb-2"
          />
          <div className="flex justify-end gap-4">
            <button
              type="button"
              onClick={() => dispatch(toggleIsEdit({ id: todo.id }))}
              className="py-1 px-3 bg-gray-200 rounded-lg border-2 border-gray-300 hover:bg-gray-300 transition-colors duration-300 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className={`py-1 px-4 rounded-lg text-white transition-all duration-300 ${title ? "bg-blue-600 hover:bg-blue-700 cursor-pointer": "bg-blue-300 cursor-not-allowed hover:opacity-90"}`}
            >
              Save
            </button>
          </div>
        </form>
      ) : (
        <>
          <div className="flex justify-between items-center mb-3">
            <h3 className={`text-xl font-medium transition-all ${todo.completed ? "text-gray-600 line-through" : "text-black"}`}>{todo.title}</h3>
            <button
              onClick={() => dispatch(toggleTodo({ id: todo.id }))}
              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center border-gray-400 text-white cursor-pointer transition-all duration-300 ${
                todo.completed
                  ? "bg-green-600 border-green-600"
                  : "bg-white hover:border-green-600"
              }`}
            >
              {todo.completed ? <FiCheck /> : ""}
            </button>
          </div>
          <p className={`text-gray-700 mb-4 ${todo.completed ? "line-through" : ""}`}>{todo.description}</p>
          <div className="flex justify-between items-center">
            <span className="text-xs text-gray-500">{todo.createdAt}</span>
            <div className="flex items-center gap-4">
              <button
                className="w-7 h-7 bg-white rounded-lg hover:text-blue-600 hover:bg-blue-200 flex items-center justify-center p-1 transition-all duration-500"
                onClick={() => dispatch(toggleIsEdit({ id: todo.id }))}
              >
                <FiEdit3 />
              </button>
              <button
                onClick={() => dispatch(deleteTodo({ id: todo.id }))}
                className="w-7 h-7 bg-white rounded-lg hover:text-red-600 hover:bg-red-200 flex items-center justify-center p-1 transition-all duration-500"
              >
                <FiTrash2 />
              </button>
            </div>
          </div>
        </>
      )}
    </li>
  );
};

export default TodoItem;
