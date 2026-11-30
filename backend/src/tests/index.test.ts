import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";
import { prismaMock, resetPrismaMock } from "../lib/__mocks__/prisma.js";

vi.mock("../lib/prisma.js", async () => {
  const { prismaMock } = await import("../lib/__mocks__/prisma.js");
  return {
    prisma: prismaMock,
  };
});
import { app } from "../index.js";

beforeEach(() => {
  resetPrismaMock();
});

describe("POST /sum", () => {
  it("Should return the sum of two numbers", async () => {
    prismaMock.sum.create.mockResolvedValue({
      id: 1,
      a: 2,
      b: 1,
      result: 3,
    });

    vi.spyOn(prismaMock.sum, "create");

    const res = await request(app).post("/sum").send({
      a: 1,
      b: 2,
    });
    expect(prismaMock.sum.create).toHaveBeenCalledWith({
      data: {
        a: 1,
        b: 2,
        result: 3,
      },
    });

    expect(res.statusCode).toBe(200);
    expect(res.body.ans).toBe(3);
    expect(res.body.id).toBe(1);
    expect(prismaMock.sum.create).toHaveBeenCalledOnce();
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

describe("POST /mul", () => {
  it("Should return the product of two numbers", async () => {
    prismaMock.mul.create.mockResolvedValue({
      id: 1,
      a: 2,
      b: 1,
      result: 2,
    });
    vi.spyOn(prismaMock.sum, "create");

    const res = await request(app).post("/mul").send({
      a: 1,
      b: 2,
    });
    expect(prismaMock.mul.create).toHaveBeenCalledWith({
      data: {
        a: 1,
        b: 2,
        result: 2,
      },
    });

    expect(res.statusCode).toBe(200);
    expect(res.body.ans).toBe(2);
    expect(res.body.id).toBe(1);
    expect(prismaMock.mul.create).toHaveBeenCalledOnce();
  });
  it("should return 411 if no inputs are provided", async () => {
    const res = await request(app).post("/mul").send({});
    expect(res.statusCode).toBe(411);
    expect(res.body.message).toBe(
      "Please provide both a and b in the request body",
    );
  });
  it("should return 400 if inputs are invalid", async () => {
    const res = await request(app)
      .post("/mul")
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
