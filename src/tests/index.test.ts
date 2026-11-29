const { describe, test, expect } = require("@jest/globals");
const sum = require("../index");

describe("sum module", () => {
  test("add 1 + 2 to equal 3", () => {
    expect(sum(1, 2)).toBe(3);
  });
});
