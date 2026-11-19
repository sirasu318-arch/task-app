import { useState,useEffect } from "react";
import Header from "./components/Header";
import StatCard from "./components/StatCard";
import TaskItem from "./components/TaskItem";
import TaskList from "./components/TaskList";
import Nav from "./components/Nav";
import TaskAddForm from './add/TaskAddForm';

const DEFAULT_TASKS = [ 
  { id: 1, title: "デザインレビューを完了する", dueDate: "2026-08-10", priority: "高", isDone: true },
  { id: 2, title: "新機能の仕様書を確認", dueDate: "2026-08-12", priority: "中", isDone: false },
];

export default function App() {

  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem('tasks');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (error) {
      console.warn("保存データを読めなかったので初期データを使います", error);
    }
    return DEFAULT_TASKS;
  });
  const [editingTask, setEditingTask] = useState(null);

  const [filter, setFilter] = useState("すべて");
  const filters = { all: "すべて", active: "進行中", done: "完了", settings: "設定" };
  const filteredTasks = tasks.filter(task => {
    if (filter === filters.all) return true;
    if (filter === filters.active) return !task.isDone;
    if (filter === filters.done) return task.isDone;
    return true;
  });

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  function toggleTask(id) {
    setTasks(prevTasks => prevTasks.map(task =>
      task.id === id ? { ...task, isDone: !task.isDone } : task
    ));
  }

  function addTask(newTask) {
    setTasks(prevTasks => [...prevTasks, {...newTask, id: Date.now(), isDone: false }]);
  }

  function updateTask(updateTask) {
    setTasks(prevTasks => prevTasks.map(task =>
      task.id === updateTask.id ? updateTask : task
    ));
  }

  const deleteTask = (id) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
  };

  const doneCount = tasks.filter(task => task.isDone).length;
  const activeCount = tasks.length - doneCount;
  const today = new Date().toISOString().slice(0,10);
  const dueTodayCount = tasks.filter(task => !task.isDone && task.dueDate === today).length;

  return (
    <>
      {editingTask ? (
        <TaskAddForm
          onClose={() => setEditingTask(null)}
          onAddTask={addTask}
          editingTask={editingTask}
          updateTask={updateTask}
        />
      ) : (
        <>
          <Header onAddClick={() => setEditingTask({ title: "",description: "",dueDate: "",priority: "中"})} count={activeCount} />
          <div style={{ display: 'flex', gap: '12px', margin: '16px 24px' }}>
            <StatCard label="未完了タスク" value={`${activeCount}/${tasks.length}件`} />
            <StatCard label="本日の期限" value={`${dueTodayCount}件`} />
          </div>
            <TaskList tasks={filteredTasks} onToggle={toggleTask} onEditing={setEditingTask} onDeleteTask={deleteTask} />
            <Nav filter={filter} setFilter={setFilter} filters={filters} />
        </>
      )}
    </>
  );
}

