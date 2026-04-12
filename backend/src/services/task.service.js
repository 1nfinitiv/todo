const crypto = require('crypto');
const { TASK_STATUS, TASK_PRIORITY } = require('../models/task.model');

const tasks = [];

const priorityRank = {
  [TASK_PRIORITY.HIGH]: 3,
  [TASK_PRIORITY.MEDIUM]: 2,
  [TASK_PRIORITY.LOW]: 1,
};

function createHttpError(statusCode, message) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

function createTask(data) {
  const newTask = {
    id: crypto.randomUUID(),
    title: data.title.trim(),
    status: data.status || TASK_STATUS.NEW,
    priority: data.priority || TASK_PRIORITY.MEDIUM,
    createdAt: new Date(),
  };

  tasks.push(newTask);
  return newTask;
}

function getTasks(sort) {
  const copied = [...tasks];

  if (sort === 'priority') {
    copied.sort((a, b) => priorityRank[b.priority] - priorityRank[a.priority]);
  }

  if (sort === 'date') {
    copied.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  return copied;
}

function findTaskById(id) {
  return tasks.find((task) => task.id === id);
}

function updateTask(id, data) {
  const task = findTaskById(id);

  if (!task) {
    throw createHttpError(404, 'Task not found');
  }

  // Бизнес правило: задача может быть перемещена в "done" только из статуса "in_progress"
  if (data.status === TASK_STATUS.DONE && task.status !== TASK_STATUS.IN_PROGRESS) {
    throw createHttpError(
      400,
      'Task can be moved to "done" only from "in_progress" status'
    );
  }

  if (data.title !== undefined) {
    task.title = data.title.trim();
  }

  if (data.status !== undefined) {
    task.status = data.status;
  }

  if (data.priority !== undefined) {
    task.priority = data.priority;
  }

  return task;
}

function deleteTask(id) {
  const taskIndex = tasks.findIndex((task) => task.id === id);

  if (taskIndex === -1) {
    throw createHttpError(404, 'Task not found');
  }

  // Бизнес правило: нельзя удалить задачу со статусом in_progress
  if (tasks[taskIndex].status === TASK_STATUS.IN_PROGRESS) {
    throw createHttpError(400, 'Task with status "in_progress" cannot be deleted');
  }

  const [deletedTask] = tasks.splice(taskIndex, 1);
  return deletedTask;
}

module.exports = {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
};
