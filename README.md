# Tasks API

An Express CRUD API written in TypeScript. Each server instance stores its tasks in memory. Restarting the server clears all tasks.

## Run locally

```sh
npm ci
npm run build
npm start
```

The server listens on port 3000 by default. Set `PORT` to use a different port.

## Endpoints

| Method | Path | Success | Behavior |
| --- | --- | --- | --- |
| GET | `/tasks` | 200 | List tasks |
| POST | `/tasks` | 201 | Create a task and return its URL in the `Location` header |
| GET | `/tasks/:id` | 200 | Retrieve a task |
| PUT | `/tasks/:id` | 200 | Replace a task |
| DELETE | `/tasks/:id` | 204 | Delete a task |

For POST and PUT, send JSON with a nonblank string `title` and an optional boolean `completed` that defaults to `false`. Responses include the server-assigned integer `id`. Invalid input returns 400, and a valid ID for a missing task returns 404.

```sh
curl -X POST http://localhost:3000/tasks \
  -H 'Content-Type: application/json' \
  -d '{"title":"Write tests","completed":false}'
```

## Tests

```sh
npm test
npm run test:coverage
```
