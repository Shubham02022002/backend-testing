import express = require("express");
import type { ErrorRequestHandler } from "express";

type Task = { id: number; title: string; completed: boolean };
type TaskInput = Omit<Task, "id">;

function readTask(body: unknown): TaskInput | undefined {
  if (!body || typeof body !== "object" || Array.isArray(body)) return;

  const { title, completed = false } = body as Record<string, unknown>;
  if (typeof title !== "string" || !title.trim() || typeof completed !== "boolean") return;

  return { title: title.trim(), completed };
}

const handleError: ErrorRequestHandler = (error, _request, response, next) => {
  if (response.headersSent) {
    next(error);
    return;
  }

  const status = error.status;
  if (Number.isInteger(status) && status >= 400 && status < 500) {
    response.status(status).json({
      error: error.type === "entity.parse.failed" ? "Invalid JSON" : "Invalid request body",
    });
    return;
  }

  response.status(500).json({ error: "Internal server error" });
};

export function createApp() {
  const app = express();
  const tasks = new Map<number, Task>();
  let nextId = 1;

  app.use(express.json());
  app.get("/tasks", (_request, response) => {
    response.json([...tasks.values()]);
  });

  app.post("/tasks", (request, response) => {
    const input = readTask(request.body);
    if (!input) {
      response.status(400).json({ error: "A title and an optional boolean completed value are required" });
      return;
    }

    const task = { id: nextId++, ...input };
    tasks.set(task.id, task);
    response.location(`/tasks/${task.id}`).status(201).json(task);
  });

  const taskRoute = app.route("/tasks/:id");
  taskRoute.all((request, response, next) => {
    const id = Number(request.params.id);
    if (!/^[1-9]\d*$/.test(request.params.id) || !Number.isSafeInteger(id)) {
      response.status(400).json({ error: "Invalid task ID" });
      return;
    }
    const task = tasks.get(id);
    if (!task) {
      response.status(404).json({ error: "Task not found" });
      return;
    }
    response.locals.task = task;
    next();
  });

  taskRoute.get((_request, response) => {
    response.json(response.locals.task);
  });

  taskRoute.put((request, response) => {
    const input = readTask(request.body);
    if (!input) {
      response.status(400).json({ error: "A title and an optional boolean completed value are required" });
      return;
    }

    const { id } = response.locals.task as Task;
    const task = { id, ...input };
    tasks.set(id, task);
    response.json(task);
  });

  taskRoute.delete((_request, response) => {
    const { id } = response.locals.task as Task;
    tasks.delete(id);
    response.status(204).end();
  });

  app.use((_request, response) => {
    response.status(404).json({ error: "Route not found" });
  });
  app.use(handleError);

  return app;
}
