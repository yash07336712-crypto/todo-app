import { useEffect, useState } from "react";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  toggleTask,
} from "./services/taskService";

function App() {
  const [tasks, setTasks] = useState([]);

  const [title, setTitle] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [filter, setFilter] = useState("all");

  // FETCH TASKS
  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getTasks();
      setTasks(data.tasks);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // EDIT
  const handleEdit = (task) => {
    setEditingId(task._id);
    setTitle(task.title);
  };

  // DELETE
  const handleDelete = async (id) => {
    try {
      setError("");
      await deleteTask(id);
      fetchTasks();
    } catch (err) {
      console.error(err);
      setError("Failed to delete task");
    }
  };

  // TOGGLE
  const handleToggle = async (id) => {
    try {
      setError("");
      await toggleTask(id);
      fetchTasks();
    } catch (err) {
      console.error(err);
      setError("Failed to toggle task");
    }
  };

  // SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    try {
      setError("");

      if (editingId) {
        await updateTask(editingId, { title });
        setEditingId(null);
      } else {
        await createTask({ title });
      }

      setTitle("");
      fetchTasks();
    } catch (err) {
      console.error(err);
      setError("Failed to save task");
    }
  };

  // FILTER
  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  // STATS
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;

  const filters = [
    { key: "all", label: "All" },
    { key: "completed", label: "Completed" },
    { key: "pending", label: "Pending" },
  ];

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-3xl mx-auto">

        {/* TITLE */}
        <h1 className="text-4xl font-bold mb-6 text-center">
          To-Do App
        </h1>

        {/* STATS */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-white p-4 rounded-lg shadow text-center">
            <p className="text-gray-500 text-sm">Total</p>
            <p className="text-2xl font-bold">{total}</p>
          </div>

          <div className="bg-green-100 p-4 rounded-lg shadow text-center">
            <p className="text-green-700 text-sm">Completed</p>
            <p className="text-2xl font-bold text-green-700">
              {completed}
            </p>
          </div>

          <div className="bg-yellow-100 p-4 rounded-lg shadow text-center">
            <p className="text-yellow-700 text-sm">Pending</p>
            <p className="text-2xl font-bold text-yellow-700">
              {pending}
            </p>
          </div>
        </div>

        {/* FILTERS */}
        <div className="flex gap-2 mb-6">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`px-4 py-2 rounded border transition ${
                filter === f.key
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white hover:bg-gray-100"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-4 rounded-lg shadow mb-6"
        >
          <input
            type="text"
            placeholder="Enter task..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button
            type="submit"
            disabled={!title.trim()}
            className="mt-3 bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50 hover:bg-blue-700 transition"
          >
            {editingId ? "Update Task" : "Add Task"}
          </button>
        </form>

        {/* STATES */}
        {loading && (
          <div className="bg-white p-4 rounded-lg shadow text-center animate-pulse">
            Loading tasks...
          </div>
        )}

        {error && (
          <p className="text-red-600 mb-3">{error}</p>
        )}

        {!loading && filteredTasks.length === 0 && (
          <div className="bg-white p-6 rounded-lg shadow text-center">
            <p className="text-gray-500 text-lg">No tasks found</p>
            <p className="text-sm text-gray-400 mt-1">
              Add your first task to get started 🚀
            </p>
          </div>
        )}

        {/* TASK LIST */}
        <div className="grid gap-4">
          {filteredTasks.map((task) => (
            <div
              key={task._id}
              className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition"
            >
              <h2
                className={`font-semibold text-lg ${
                  task.completed
                    ? "line-through text-gray-400"
                    : ""
                }`}
              >
                {task.title}
              </h2>

              <p className="text-gray-500 mt-2">
                Status:{" "}
                <span
                  className={
                    task.completed
                      ? "text-green-600"
                      : "text-yellow-600"
                  }
                >
                  {task.completed ? "Completed" : "Pending"}
                </span>
              </p>

              <div className="mt-3 flex gap-2 flex-wrap">
                <button
                  onClick={() => handleEdit(task)}
                  className="bg-yellow-500 text-white px-4 py-2 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(task._id)}
                  className="bg-red-600 text-white px-4 py-2 rounded"
                >
                  Delete
                </button>

                <button
                  onClick={() => handleToggle(task._id)}
                  className={`px-4 py-2 rounded text-white transition ${
                    task.completed
                      ? "bg-gray-600 hover:bg-gray-700"
                      : "bg-green-600 hover:bg-green-700"
                  }`}
                >
                  {task.completed ? "Mark Pending" : "Mark Done"}
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default App;