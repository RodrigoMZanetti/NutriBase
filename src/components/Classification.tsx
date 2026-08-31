import classifications from "../utils/classification";
import styles from "./Classification.module.css";

interface ClassificationProps {
  gender: "Male" | "Female";
  bodyFatPercentage: number;
}

function Classification({ gender, bodyFatPercentage }: ClassificationProps) {
  return (
    <div className={styles.wrapper}>
      <p>You body fat is: {bodyFatPercentage}</p>
      {classifications[gender].map((classification) => {
        const isActive =
          bodyFatPercentage >= classification.min &&
          bodyFatPercentage < classification.max;

        return (
          <div
            key={classification.label}
            className={isActive ? styles.range_active : styles.range}
          >
            <span
              className={styles.dot}
              style={{ backgroundColor: classification.color }}
            />
            <p className={styles.label}>{classification.label}</p>

            <span className={styles.interval}>
              {classification.min}% – {classification.max}%
            </span>
          </div>
        );
      })}
    </div>
  );
}

export default Classification;
