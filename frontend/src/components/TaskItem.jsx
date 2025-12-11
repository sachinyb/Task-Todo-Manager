import React from 'react';

const TaskItem = ({ task, onComplete }) => {
  const handleComplete = () => {
    if (!task.completed) {
      onComplete(task.id);
    }
  };

  return (
    <article className={`task-card fade-in ${task.completed ? 'task-completed' : ''}`}>
      <div className="task-main">
        <h3 className="task-title">{task.title}</h3>
        <p className="task-meta">
          Created: {new Date(task.createdAt).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}
        </p>
      </div>
      <div className="task-actions">
        <button
          type="button"
          className={`secondary-button complete-button ${task.completed ? 'completed' : ''}`}
          onClick={handleComplete}
          disabled={task.completed}
        >
          {task.completed ? 'Completed' : 'Mark Complete'}
        </button>
      </div>
    </article>
  );
};

export default TaskItem;
