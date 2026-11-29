const { describe, test, expect } = require("@jest/globals");
const Calculator = require("../index");

const calc = new Calculator();

describe("Calculation module", () => {
  describe("Sum module", () => {
    test("add 1 + 2 to equal 3", () => {
      expect(calc.sum(1, 2)).toBe(3);
    });
    test("add -2 + 2 to equal 0", () => {
      expect(calc.sum(-2, 2)).toBe(0);
    });
  });

  describe("Mul module", () => {
    test("multilpy 1 * 2 to equal 2", () => {
      expect(calc.mul(1, 2)).toBe(2);
    });
    test("multilpy -1 * -2 to equal 2", () => {
      expect(calc.mul(-1, -2)).toBe(2);
    });
    test("multilpy -1 * 2 to equal -2", () => {
      expect(calc.mul(-1, 2)).toBe(-2);
    });
  });
  describe("Sub module", () => {
    test("subtract 2 - 1 to equal 1", () => {
      expect(calc.sub(2, 1)).toBe(1);
    });
    test("subtract -2 - 2 to equal -4", () => {
      expect(calc.sub(-2, 2)).toBe(-4);
    });
  });
  describe("Div module", () => {
    test("divide 4 / 2 to equal 2", () => {
      expect(calc.div(4, 2)).toBe(2);
    });
    test("divide -4 / 2 to equal -2", () => {
      expect(calc.div(-4, 2)).toBe(-2);
    });
  });
  describe("Mod module", () => {
    test("mod 5 % 2 to equal 1", () => {
      expect(calc.mod(5, 2)).toBe(1);
    });
    test("mod -5 % 2 to equal -1", () => {
      expect(calc.mod(-5, 2)).toBe(-1);
    });
  });
  describe("Pow module", () => {
    test("pow 2 ** 3 to equal 8", () => {
      expect(calc.pow(2, 3)).toBe(8);
    });
    test("pow -2 ** 3 to equal -8", () => {
      expect(calc.pow(-2, 3)).toBe(-8);
    });
  });
});
