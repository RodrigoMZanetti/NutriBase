interface MeasurementsValidation {
  neck: string;
  waist: string;
}

function validateMeasurements({
  neck,
  waist,
}: MeasurementsValidation): string | null {
  if (Number(neck) >= Number(waist)) {
    return "Waist must be larger than neck";
  } else {
    return null;
  }
}

export default validateMeasurements;
