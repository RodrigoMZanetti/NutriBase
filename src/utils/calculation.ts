interface Calculation {
  neck: string;
  waist: string;
  hip: string;
  height: string;
  gender: null | "Male" | "Female";
}

function calculation({
  neck,
  waist,
  hip,
  height,
  gender,
}: Calculation): number {
  const neckResult = parseFloat(neck);
  const waistResult = parseFloat(waist);
  const hipResult = parseFloat(hip);
  const heightResult = parseFloat(height);

  let fatPercentage;

  if (gender === "Male") {
    fatPercentage =
      495 /
        (1.0324 -
          0.19077 * Math.log10(waistResult - neckResult) +
          0.15456 * Math.log10(heightResult)) -
      450;

    return fatPercentage;
  } else {
    fatPercentage =
      495 /
        (1.29579 -
          0.35004 * Math.log10(waistResult + hipResult - neckResult) +
          0.221 * Math.log10(heightResult)) -
      450;

    return fatPercentage;
  }
}

export default calculation;
