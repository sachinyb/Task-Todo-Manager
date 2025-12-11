import React, { useEffect, useState } from 'react';
import AddTaskForm from '../components/AddTaskForm.jsx';
import TaskItem from '../components/TaskItem.jsx';
import { fetchTasks, createTask, completeTask } from '../api/api.js';

const TasksPage = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadTasks = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await fetchTasks();
      // Sort: incomplete first, then complete
      const sorted = [...data].sort((a, b) => Number(a.completed) - Number(b.completed));
      setTasks(sorted);
    } catch (err) {
      setError('Failed to load tasks');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleAddTask = async (title) => {
    try {
      const newTask = await createTask(title);
      setTasks((prev) => {
        const updated = [newTask, ...prev];
        return updated.sort((a, b) => Number(a.completed) - Number(b.completed));
      });
    } catch (err) {
      setError('Failed to add task');
      console.error(err);
    }
  };

  const handleCompleteTask = async (id) => {
    try {
      const updatedTask = await completeTask(id);
      setTasks((prev) => {
        const updated = prev.map((task) => (task.id === id ? updatedTask : task));
        return updated.sort((a, b) => Number(a.completed) - Number(b.completed));
      });
    } catch (err) {
      setError('Failed to complete task');
      console.error(err);
    }
  };

  return (
    <div className="app-root">
      <div className="gradient-bg" />
      <main className="tasks-container">
        <header className="tasks-header">
          <h1 className="title">Task / Todo Manager</h1>
          <p className="subtitle">Organize your tasks with a beautiful, animated UI.</p>
        </header>

        <section className="card add-task-card fade-in">
          <AddTaskForm onAddTask={handleAddTask} />
        </section>

        <section className="card tasks-list-card fade-in">
          <div className="tasks-list-header">
            <h2>Tasks</h2>
            <span className="tasks-count">{tasks.filter((t) => !t.completed).length} open</span>
          </div>

          {loading && <p className="info-text">Loading tasks...</p>}
          {error && <p className="error-text">{error}</p>}

          {!loading && tasks.length === 0 && <p className="info-text">No tasks yet. Add your first one!</p>}

          <div className="tasks-grid">
            {tasks.map((task) => (
              <TaskItem key={task.id} task={task} onComplete={handleCompleteTask} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default TasksPage;
