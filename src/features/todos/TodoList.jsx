import { useSelector } from "react-redux";
import { selectVisibleTodos } from "./todoSlice";
import { FiCheckSquare } from "react-icons/fi";
import TodoItem from "./TodoItem";

const TodoList = () => {
  const todos = useSelector(selectVisibleTodos);

  if (todos.length === 0) {
    return (
      <div className="flex flex-col gap-4 items-center text-center p-12">
        <div className="w-20 h-20 flex items-center justify-center text-3xl bg-gray-200 rounded-full">
          <FiCheckSquare />
        </div>
        <p className="text-xl text-gray-900 font-medium md:text-2xl">
          No tasks found
        </p>
        <p className="text-gray-600">
          Create your first task to get started with organizing your work.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-8">
      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
