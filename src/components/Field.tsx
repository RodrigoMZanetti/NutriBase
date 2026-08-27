import styles from "./Field.module.css";
import { useState, type ChangeEvent } from "react";
import fieldImage from "../utils/fieldImages";

interface FieldProps {
  name: string;
  label: string;
  value: string;
  handleChange: (e: ChangeEvent<HTMLInputElement>) => void;
}

function Field({ name, label, value, handleChange }: FieldProps) {
  const image = fieldImage[name];
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={styles.field}>
      <div className={styles.labelRow}>
        <label htmlFor={name} className={styles.label}>
          {label}
        </label>
        {image && (
          <button
            type="button"
            className={styles.info}
            onClick={() => setIsOpen(!isOpen)}
            aria-label={`How to measure ${label}`}
          >
            i
          </button>
        )}
      </div>
      <input
        type="number"
        className={styles.input}
        name={name}
        value={value}
        onChange={handleChange}
        id={name}
      />
      {image && isOpen && (
        <img src={image} alt={label} className={styles.image} />
      )}
    </div>
  );
}
export default Field;
