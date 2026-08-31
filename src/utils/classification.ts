import type { ClassificationRange } from "../types/classification";

const maleClassification: ClassificationRange[] = [
  { label: "Low", min: 0, max: 8, color: "#d9b64e" },
  { label: "Healthy", min: 8, max: 20, color: "#7d9161" },
  { label: "Slightly High", min: 20, max: 25, color: "#cc8b52" },
  { label: "High", min: 25, max: 100, color: "#c05f52" },
];

const femaleClassification: ClassificationRange[] = [
  { label: "Low", min: 0, max: 23, color: "#d9b64e" },
  { label: "Healthy", min: 23, max: 34, color: "#7d9161" },
  { label: "Slightly High", min: 34, max: 40, color: "#cc8b52" },
  { label: "High", min: 40, max: 100, color: "#c05f52" },
];

export default { Male: maleClassification, Female: femaleClassification };
