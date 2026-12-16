const express = require('express');

const {
  getAllTasks,
  createTask,
  getTask,
  updateTask,
  replaceTask,
  deleteTask,
} = require('../controllers/task');

const router = express.Router();

router.route('/').get(getAllTasks).post(createTask);
router.route('/:id').get(getTask).patch(updateTask).put(replaceTask).delete(deleteTask);

module.exports = router;
