import { useMemo, useRef } from "react";
import { usePersistTasks } from "./hooks/usePersistTasks"; // تأكد من المسار
import type { Task } from "./types/task";

function App() {
  // استخدام الـ Hook المخصص بدلاً من useState العادية
  const [tasks, setTasks] = usePersistTasks();
  const newTaskRef = useRef<HTMLInputElement>(null);

  const handleToggleTask = (taskId: number) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleDeleteTask = (taskId: number) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
  };

  const handleAddTask = () => {
    const text = newTaskRef.current?.value;
    if (!text || !text.trim()) return;

    setTasks((prevTasks) => [
      ...prevTasks,
      { id: Date.now(), text: text.trim(), completed: false },
    ]);

    if (newTaskRef.current) {
      newTaskRef.current.value = "";
    }
  };

  const remainingTasksCount = useMemo(
    () => tasks.filter((t) => !t.completed).length,
    [tasks]
  );

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-8">
      <div className="bg-white border-2 border-black p-8 w-full max-w-lg rounded-sm">
        <h1 className="text-4xl font-bold text-center mb-8 text-black uppercase tracking-wider">
          To Do List
        </h1>

        <div className="flex gap-3 mb-8">
          <input
            ref={newTaskRef}
            className="flex-1 border-2 border-black px-4 py-3 bg-white text-black placeholder-black focus:outline-none focus:bg-gray-50 rounded-sm"
            type="text"
            placeholder="Add a new task..."
            onKeyDown={(e) => e.key === "Enter" && handleAddTask()}
          />
          <button
            onClick={handleAddTask}
            className="cursor-pointer bg-black hover:bg-gray-900 text-white font-bold px-6 py-3 border-2 border-black rounded-sm transition-colors"
          >
            +
          </button>
        </div>

        <div className="space-y-4">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="flex items-center gap-4 p-4 border-2 border-black bg-white rounded-sm hover:shadow-[2px_2px_0px_rgba(0,0,0,1)] transition-all"
            >
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => handleToggleTask(task.id)}
                className="w-6 h-6 appearance-none border-2 border-black rounded-sm bg-white checked:bg-black checked:border-black cursor-pointer relative after:content-['✓'] after:text-white after:absolute after:hidden checked:after:block after:left-1 after:top-[-2px] transition-colors"
              />
              <span
                onClick={() => handleToggleTask(task.id)}
                className={`flex-1 text-lg transition-colors cursor-pointer ${
                  task.completed ? "line-through text-gray-500" : "text-black"
                }`}
              >
                {task.text}
              </span>
              <button
                onClick={() => handleDeleteTask(task.id)}
                className="text-black hover:text-red-600 font-bold text-3xl transition-colors cursor-pointer"
              >
                ×
              </button>
            </div>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t-2 border-black text-center text-black font-medium flex justify-between items-center">
          <span>
            Remaining tasks: <span className="font-bold">{remainingTasksCount}</span>
          </span>
        </div>
      </div>
    </div>
  );
}

export default App;