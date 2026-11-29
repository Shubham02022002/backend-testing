import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";

vi.mock("../lib/prisma.js", () => ({
  prisma: {
    sum: {
      create: vi.fn().mockResolvedValue({
        id: 1,
        a: 1,
        b: 2,
        result: 3,
      }),
    },
  },
}));

import { app } from "../index.js";

describe("POST /sum", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("Should return the sum of two numbers", async () => {
    const res = await request(app).post("/sum").send({
      a: 1,
      b: 2,
    });
    expect(res.statusCode).toBe(200);
    expect(res.body.result).toBe(3);
  });
  it("should return 411 if no inputs are provided", async () => {
    const res = await request(app).post("/sum").send({});
    expect(res.statusCode).toBe(411);
    expect(res.body.message).toBe(
      "Please provide both a and b in the request body",
    );
  });
  it("should return 400 if inputs are invalid", async () => {
    const res = await request(app)
      .post("/sum")
      .send({ a: "not_a_number", b: "also_not_a_number" });
    expect(res.statusCode).toBe(400);
    expect(res.body.error).toBe("Invalid inputs");
  });
});

describe("GET /", () => {
  it("Should send back Hello, World!", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe("Hello, World!");
  });
});
