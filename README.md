# Project 2 — Backend API Development (Taskline API, in-memory)

A REST API for Tasks, built with Express. Data lives in a JS array in memory —
it resets every time the server restarts. (Project 3 fixes that.)

## How to run
```bash
cd project2
npm install
npm start
# Server runs at http://localhost:3000
```

## Endpoints

| Method | Route          | Description                  | Success | Errors        |
|--------|----------------|-------------------------------|---------|---------------|
| GET    | /tasks         | List all tasks (optional `?done=true`) | 200 | - |
| GET    | /tasks/:id     | Get one task                  | 200     | 404           |
| POST   | /tasks         | Create a task                 | 201     | 400           |
| PUT    | /tasks/:id     | Full update                   | 200     | 400, 404      |
| PATCH  | /tasks/:id     | Partial update                | 200     | 400, 404      |
| DELETE | /tasks/:id     | Delete a task                 | 204     | 404           |

### Example request bodies
```json
// POST /tasks
{ "title": "Write tests", "priority": "high" }

// PATCH /tasks/1
{ "done": true }
```

## Test it
With the server running, in another terminal:
```bash
curl http://localhost:3000/tasks
curl -X POST http://localhost:3000/tasks -H "Content-Type: application/json" -d '{"title":"New task"}'
```
Or import the routes into Postman/Insomnia.

## Key requirements covered
- RESTful endpoints (nouns for resources, HTTP verbs for actions)
- Input validation with 400 responses on bad data
- Correct status codes (200/201/204/400/404)
