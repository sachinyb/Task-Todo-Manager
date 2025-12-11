const express = require('express');
const router = express.Router();
const {
  getAllTasks,
  createTask,
  completeTask,
} = require('./tasksController');

router.get('/tasks', getAllTasks);
router.post('/tasks', createTask);
router.post('/tasks/:taskId/complete', completeTask);

module.exports = router;
