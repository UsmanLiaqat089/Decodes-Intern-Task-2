// Project 2: Backend API Development
// Goal: REST endpoints for Tasks, with validation and proper status codes.
// Data lives in memory for now (an array) — Project 3 swaps this for a real database.

const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// ---------- "Database" (in-memory, resets on restart) ----------
let tasks = [
  { id: 1, title: 'Design the schema', priority: 'high', done: false },
  { id: 2, title: 'Wire up the API', priority: 'medium', done: false }
];
let nextId = 3;

// ---------- Helpers ----------
const VALID_PRIORITIES = ['low', 'medium', 'high'];

function findTask(id) {
  return tasks.find(t => t.id === Number(id));
}

function validateTaskInput(body, { partial = false } = {}) {
  const errors = [];

  if (!partial || body.title !== undefined) {
    if (typeof body.title !== 'string' || body.title.trim().length === 0) {
      errors.push('title is required and must be a non-empty string.');
    } else if (body.title.length > 120) {
      errors.push('title must be 120 characters or fewer.');
    }
  }

  if (body.priority !== undefined && !VALID_PRIORITIES.includes(body.priority)) {
    errors.push(`priority must be one of: ${VALID_PRIORITIES.join(', ')}.`);
  }

  if (body.done !== undefined && typeof body.done !== 'boolean') {
    errors.push('done must be a boolean.');
  }

  return errors;
}

// ---------- Routes ----------

// GET /tasks - list all tasks (supports ?done=true/false filter)
app.get('/tasks', (req, res) => {
  let result = tasks;
  if (req.query.done !== undefined) {
    const wantDone = req.query.done === 'true';
    result = tasks.filter(t => t.done === wantDone);
  }
  res.status(200).json(result);
});

// GET /tasks/:id - get a single task
app.get('/tasks/:id', (req, res) => {
  const task = findTask(req.params.id);
  if (!task) {
    return res.status(404).json({ error: `Task ${req.params.id} not found.` });
  }
  res.status(200).json(task);
});

// POST /tasks - create a task
app.post('/tasks', (req, res) => {
  const errors = validateTaskInput(req.body);
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const newTask = {
    id: nextId++,
    title: req.body.title.trim(),
    priority: req.body.priority || 'medium',
    done: false
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

// PUT /tasks/:id - full update of a task
app.put('/tasks/:id', (req, res) => {
  const task = findTask(req.params.id);
  if (!task) {
    return res.status(404).json({ error: `Task ${req.params.id} not found.` });
  }

  const errors = validateTaskInput(req.body);
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  task.title = req.body.title.trim();
  task.priority = req.body.priority || 'medium';
  task.done = req.body.done ?? false;

  res.status(200).json(task);
});

// PATCH /tasks/:id - partial update (e.g. just toggling done)
app.patch('/tasks/:id', (req, res) => {
  const task = findTask(req.params.id);
  if (!task) {
    return res.status(404).json({ error: `Task ${req.params.id} not found.` });
  }

  const errors = validateTaskInput(req.body, { partial: true });
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  if (req.body.title !== undefined) task.title = req.body.title.trim();
  if (req.body.priority !== undefined) task.priority = req.body.priority;
  if (req.body.done !== undefined) task.done = req.body.done;

  res.status(200).json(task);
});

// DELETE /tasks/:id - remove a task
app.delete('/tasks/:id', (req, res) => {
  const index = tasks.findIndex(t => t.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: `Task ${req.params.id} not found.` });
  }
  tasks.splice(index, 1);
  res.status(204).send();
});

// ---------- Fallback error handling ----------
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found.' });
});

app.listen(PORT, () => {
  console.log(`Taskline API (in-memory) running at http://localhost:${PORT}`);
});
