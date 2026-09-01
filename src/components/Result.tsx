import styles from "./Result.module.css";

interface Calcule {
  calcule: number | null;
  errorMessage: string | null;
}

function Result({ calcule, errorMessage }: Calcule) {
  if (errorMessage) {
    return (
      <div className={styles.error_box}>
        <span className={styles.error}>{errorMessage}</span>
      </div>
    );
  } else if (!calcule) {
    return (
      <div className={styles.waiting}>
        <p>Your result will be show here</p>
      </div>
    );
  } else {
    return (
      <div className={styles.result}>
        <span className={styles.label}>Body fat</span>
        <span className={styles.value}>{calcule.toFixed(1)}%</span>
      </div>
    );
  }
}
export default Result;
