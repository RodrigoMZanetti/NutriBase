import styles from "./Field.module.css";
import type { ChangeEvent } from "react";

interface FieldProps {
  name: string;
  label: string;
  value: string;
  handleChange: (e: ChangeEvent<HTMLInputElement>) => void;
}

function Field({ name, label, value, handleChange }: FieldProps) {
  return (
    <div className={styles.field}>
      <label htmlFor={name} className={styles.label}>
        {label}
      </label>
      <input
        type="number"
        className={styles.input}
        name={name}
        value={value}
        onChange={handleChange}
        id={name}
      />
    </div>
  );
}
export default Field;
