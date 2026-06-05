import { useEffect, useState } from "react";
import axios from "axios";
import { MdModeEditOutline, MdOutlineDone } from "react-icons/md";
import { FaTrash } from "react-icons/fa6";
import { IoClose } from "react-icons/io5";

function App() {
  const [description, setDescription] = useState("");
  const [todos, setTodos] = useState([]);
  const [editingTodo, setEditingTodo] = useState(null);
  const [editedText, setEditedText] = useState("");
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);

  const getTodos = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await axios.get("http://localhost:5000/todos");
      setTodos(res.data);
      console.log(res.data);
    } catch (err) {
      console.log(err.message);
      setError("Failed to fetch todos. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getTodos();
  }, []);

  const onSubmitForm = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/todos", {
        description,
        completed: false,
      });
      setDescription("");
      getTodos();
    } catch (err) {
      console.log(err.message);
    }
  };

  const saveEdit = async (id, completed) => {
    try {
      await axios.put(`http://localhost:5000/todos/${id}`, {
        description: editedText,
        completed: completed ?? false,
      });

      setEditingTodo(null);
      setEditedText("");
      getTodos();
    } catch (err) {
      console.log(err.message);
    }
  };

  const deleteTodo = async (id, completed) => {
    try {
      await axios.delete(`http://localhost:5000/todos/${id}`);
      setTodos(todos.filter((todo) => todo.todo_id !== id));
    } catch (err) {
      console.log(err.message);
    }
  };

  const toggleCompleted = async (id) => {
    try {
      const todo = todos.find((t) => t.todo_id === id);

      await axios.put(`http://localhost:5000/todos/${id}`, {
        description: todo.description,
        completed: !todo.completed,
      });

      setTodos((prev) =>
        prev.map((t) =>
          t.todo_id === id ? { ...t, completed: !t.completed } : t,
        ),
      );
    } catch (err) {
      console.log(err.message);
    }
  };

  return (
    <>
      <div className=" min-h-screen bg-gray-800 flex justify-center items-center p-4  ">
        <div className=" bg-gray-50 rounded-2xl shadow-xl w-full max-w-lg p-8">
          <h1 className=" text-4xl font-bold text-center text-gray-800">
            PERN Todo-App
          </h1>
          <form
            onSubmit={onSubmitForm}
            className="flex items-center shadow-sm border p-3 rounded-lg mb-6 mt-6"
          >
            <input
              className="flex-1 w-full outline-none px-3 py-1.5 text-gray-700 placeholder-gray-400"
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What needs to be done?"
              required
            />
            <button className="bg-blue-600 hover:bg-blue-600 text-white px-4 py-2 rounded-md font-medium cursor-pointer">
              Add Task
            </button>
          </form>
          <div>
            {todos.length === 0 ? (
              <p className="text-gray-600">
                No tasks available. Add a new task
              </p>
            ) : (
              <div className=" flex flex-col gap-y-4">
                {todos.map((todo) => (
                  <div
                    key={todo.todo_id}
                    className="flex items-center justify-between bg-gray-100 p-4 rounded-lg shadow-sm"
                  >
                    {editingTodo === todo.todo_id ? (
                      <div className="flex items-center gap-x-3 w-full">
                        <input
                          className="flex-1 p-3 border rounded-lg border-gray-200 outline-none focus:ring-2 focus:ring-blue-300 text-gray-700 shadow-inner"
                          type="text"
                          value={editedText}
                          onChange={(e) => setEditedText(e.target.value)}
                        />
                        <div>
                          <button
                            onClick={() =>
                              saveEdit(todo.todo_id, todo.completed)
                            }
                            className="px-4 py-2 bg-green-500 text-white rounded-lg mr-2 hover:bg-green-600 duration-300"
                          >
                            <MdOutlineDone />
                          </button>
                          <button
                            onClick={() => setEditingTodo(null)}
                            className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-red-500 duration-300"
                          >
                            <IoClose />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="flex items-center gap-x-3 flex-1">
                          <button
                            onClick={() => toggleCompleted(todo.todo_id)}
                            className={`h-6 w-6 border-2 rounded-full flex items-center justify-center transition-all duration-200 ${
                              todo.completed
                                ? "bg-green-500 border-green-500 text-white"
                                : "border-gray-300 hover:border-blue-400"
                            }`}
                          >
                            {todo.completed && <MdOutlineDone size={14} />}
                          </button>

                          <span className="flex-1 text-gray-700 break-all">
                            {todo.description}
                          </span>

                          <div className="flex gap-x-2">
                            <button
                              onClick={() => {
                                setEditingTodo(todo.todo_id);
                                setEditedText(todo.description);
                              }}
                              className="p-2 text-blue-500 hover:text-blue-800 rounded-lg hover:bg-sky-200 duration-300"
                            >
                              <MdModeEditOutline />
                            </button>

                            <button
                              onClick={() => deleteTodo(todo.todo_id)}
                              className="p-2 text-blue-500 hover:text-red-500 rounded-lg hover:bg-red-200 duration-300"
                            >
                              <FaTrash />
                            </button>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
