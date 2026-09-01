import calculation from "./calculation";
import { describe, it, expect } from "vitest";

describe("calculation", () => {
  it("calculates body fat for male", () => {
    const result = calculation({
      neck: "34",
      waist: "80",
      hip: "95",
      height: "180",
      gender: "Male",
    });

    expect(result).toBeCloseTo(15.3, 1);
  });

  it("calculates body fat for woman", () => {
    const result = calculation({
      neck: "32",
      waist: "70",
      hip: "95",
      height: "165",
      gender: "Female",
    });

    expect(result).toBeCloseTo(24.9, 1);
  });
});
