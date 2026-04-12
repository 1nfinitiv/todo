const taskService = require('../services/task.service');
const { validateCreateTask, validateUpdateTask } = require('../utils/validate');

function createTask(req, res, next) {
  try {
    const validationError = validateCreateTask(req.body);
    if (validationError) {
      return res.status(400).json({ error: validationError });
    }

    const task = taskService.createTask(req.body);
    return res.status(201).json(task);
  } catch (error) {
    return next(error);
  }
}

function getTasks(req, res, next) {
  try {
    const { sort } = req.query;

    if (sort !== undefined && !['priority', 'date'].includes(sort)) {
      return res.status(400).json({ error: 'Query "sort" must be "priority" or "date"' });
    }

    const tasks = taskService.getTasks(sort);
    return res.status(200).json(tasks);
  } catch (error) {
    return next(error);
  }
}

function updateTask(req, res, next) {
  try {
    const validationError = validateUpdateTask(req.body);
    if (validationError) {
      return res.status(400).json({ error: validationError });
    }

    const task = taskService.updateTask(req.params.id, req.body);
    return res.status(200).json(task);
  } catch (error) {
    return next(error);
  }
}

function deleteTask(req, res, next) {
  try {
    const task = taskService.deleteTask(req.params.id);
    return res.status(200).json(task);
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
};
