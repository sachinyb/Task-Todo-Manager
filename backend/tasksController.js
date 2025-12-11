const { db } = require('./db');

const getAllTasks = (req, res) => {
  db.all('SELECT * FROM tasks ORDER BY completed ASC, datetime(createdAt) DESC', [], (err, rows) => {
    if (err) {
      console.error('Error fetching tasks', err.message);
      return res.status(500).json({ error: 'Failed to fetch tasks' });
    }

    const tasks = rows.map((row) => ({
      id: row.id,
      title: row.title,
      completed: !!row.completed,
      createdAt: row.createdAt,
    }));

    res.json(tasks);
  });
};

const createTask = (req, res) => {
  const { title } = req.body;

  if (!title || !title.trim()) {
    return res.status(400).json({ error: 'Title is required' });
  }

  const trimmedTitle = title.trim();

  const stmt = db.prepare('INSERT INTO tasks (title, completed, createdAt) VALUES (?, 0, datetime(\'now\'))');
  stmt.run(trimmedTitle, function (err) {
    if (err) {
      console.error('Error creating task', err.message);
      return res.status(500).json({ error: 'Failed to create task' });
    }

    const newTask = {
      id: this.lastID,
      title: trimmedTitle,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    res.status(201).json(newTask);
  });
  stmt.finalize();
};

const completeTask = (req, res) => {
  const { taskId } = req.params;

  db.run(
    'UPDATE tasks SET completed = 1 WHERE id = ?',
    [taskId],
    function (err) {
      if (err) {
        console.error('Error completing task', err.message);
        return res.status(500).json({ error: 'Failed to complete task' });
      }

      if (this.changes === 0) {
        return res.status(404).json({ error: 'Task not found' });
      }

      db.get('SELECT * FROM tasks WHERE id = ?', [taskId], (err, row) => {
        if (err) {
          console.error('Error fetching updated task', err.message);
          return res.status(500).json({ error: 'Failed to fetch updated task' });
        }

        const task = {
          id: row.id,
          title: row.title,
          completed: !!row.completed,
          createdAt: row.createdAt,
        };

        res.json(task);
      });
    }
  );
};

module.exports = {
  getAllTasks,
  createTask,
  completeTask,
};
