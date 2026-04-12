const { TASK_STATUS, TASK_PRIORITY } = require('../models/task.model');

function isValidStatus(status) {
  return Object.values(TASK_STATUS).includes(status);
}

function isValidPriority(priority) {
  return Object.values(TASK_PRIORITY).includes(priority);
}

function validateCreateTask(payload) {
  const { title, status, priority } = payload;

  if (!title || typeof title !== 'string' || !title.trim()) {
    return 'Field "title" is required';
  }

  if (status !== undefined && !isValidStatus(status)) {
    return 'Field "status" must be one of: new, in_progress, done';
  }

  if (priority !== undefined && !isValidPriority(priority)) {
    return 'Field "priority" must be one of: low, medium, high';
  }

  return null;
}

function validateUpdateTask(payload) {
  const { title, status, priority } = payload;

  if (title !== undefined && (typeof title !== 'string' || !title.trim())) {
    return 'Field "title" cannot be empty';
  }

  if (status !== undefined && !isValidStatus(status)) {
    return 'Field "status" must be one of: new, in_progress, done';
  }

  if (priority !== undefined && !isValidPriority(priority)) {
    return 'Field "priority" must be one of: low, medium, high';
  }

  return null;
}

module.exports = {
  isValidStatus,
  isValidPriority,
  validateCreateTask,
  validateUpdateTask,
};
