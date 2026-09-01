import validateMeasurements from "./validation";
import { describe, it, expect } from "vitest";

describe("measurements validation", () => {
  it("neck equal or higher than waist", () => {
    const result = validateMeasurements({ neck: "81", waist: "80" });
    expect(result).toBe("Waist must be larger than neck");
  });

  it("neck lower than waist", () => {
    const result = validateMeasurements({ neck: "50", waist: "80" });
    expect(result).toBe(null);
  });
});
