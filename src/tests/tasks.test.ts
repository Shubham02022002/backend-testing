import { beforeEach, describe, expect, it } from "@jest/globals";
import request = require("supertest");
import { createApp } from "../app";

describe("Tasks API", () => {
  let app: ReturnType<typeof createApp>;

  beforeEach(() => {
    app = createApp();
  });

  it("lists an empty collection", async () => {
    await request(app).get("/tasks").expect(200, []);
  });

  it("creates, lists, reads, replaces, and deletes a task", async () => {
    const created = { id: 1, title: "Write tests", completed: false };
    await request(app).post("/tasks").send({ title: " Write tests " })
      .expect("Location", "/tasks/1").expect(201, created);

    const second = { id: 2, title: "Review tests", completed: true };
    await request(app).post("/tasks").send({ title: second.title, completed: true })
      .expect(201, second);
    await request(app).get("/tasks").expect(200, [created, second]);
    await request(app).get("/tasks/1").expect(200, created);

    const replaced = { id: 1, title: "Run tests", completed: true };
    await request(app).put("/tasks/1").send({ title: "Run tests", completed: true })
      .expect(200, replaced);
    await request(app).get("/tasks/1").expect(200, replaced);

    const deleted = await request(app).delete("/tasks/1").expect(204);
    expect(deleted.text).toBe("");
    await request(app).get("/tasks/1").expect(404, { error: "Task not found" });
    await request(app).get("/tasks").expect(200, [second]);
  });

  it("defaults completed to false when replacing a task", async () => {
    await request(app).post("/tasks").send({ title: "Old", completed: true }).expect(201);
    await request(app).put("/tasks/1").send({ title: "New" })
      .expect(200, { id: 1, title: "New", completed: false });
  });

  it.each([{}, [], { title: " " }, { title: 42 }, { title: "Task", completed: "true" }])(
    "rejects invalid task input %j on create and replace",
    async (body) => {
      await request(app).post("/tasks").send(body).expect(400);
      await request(app).get("/tasks").expect(200, []);
      const task = { id: 1, title: "Keep this", completed: false };
      await request(app).post("/tasks").send({ title: task.title }).expect(201, task);
      await request(app).put("/tasks/1").send(body).expect(400);
      await request(app).get("/tasks/1").expect(200, task);
    },
  );

  it("rejects a missing body", async () => {
    await request(app).post("/tasks").expect(400);
  });

  it.each(["0", "-1", "1.5", "abc", "9007199254740992"])("rejects invalid ID %s", async (id) => {
    await request(app).get(`/tasks/${id}`).expect(400, { error: "Invalid task ID" });
  });

  it("returns 404 for each operation on a missing task", async () => {
    const error = { error: "Task not found" };
    await request(app).get("/tasks/99").expect(404, error);
    await request(app).put("/tasks/99").send({ title: "Missing" }).expect(404, error);
    await request(app).delete("/tasks/99").expect(404, error);
  });

  it("returns JSON for malformed input, oversized input, and unknown routes", async () => {
    await request(app).post("/tasks").type("json").send("{")
      .expect(400, { error: "Invalid JSON" });
    await request(app).post("/tasks").send({ title: "x".repeat(103_000) })
      .expect(413, { error: "Invalid request body" });
    await request(app).get("/unknown").expect(404, { error: "Route not found" });
  });
});
