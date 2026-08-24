import styles from "./Form.module.css";
import type { ChangeEvent, SubmitEvent } from "react";
import type { Measurements } from "../types/measurements";

interface Props {
  form: Measurements;
  handleChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handleFormSubmit: (e: SubmitEvent<HTMLFormElement>) => void;
  isComplete: boolean;
}

function Form({ form, handleChange, handleFormSubmit, isComplete }: Props) {
  return (
    <form action="" className={styles.form} onSubmit={handleFormSubmit}>
      <div className={styles.radio_group}>
        <label className={styles.radio}>
          <input
            type="radio"
            name="gender"
            value="Male"
            checked={form.gender === "Male"}
            onChange={handleChange}
            className={styles.input_radio}
          />
          Male
        </label>
        <label className={styles.radio}>
          <input
            type="radio"
            name="gender"
            value="Female"
            className={styles.input_radio}
            checked={form.gender === "Female"}
            onChange={handleChange}
          />
          Female
        </label>
      </div>

      <div className={styles.field}>
        <label htmlFor="age" className={styles.label}>
          Your age
        </label>
        <input
          type="number"
          className={styles.input}
          name="age"
          value={form.age}
          onChange={handleChange}
          id="age"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="height" className={styles.label}>
          Your height - centimeters
        </label>
        <input
          type="number"
          className={styles.input}
          name="height"
          value={form.height}
          onChange={handleChange}
          id="height"
        />
      </div>
      <div className={styles.field}>
        <label htmlFor="weight" className={styles.label}>
          Your weight - Kg
        </label>
        <input
          type="number"
          className={styles.input}
          onChange={handleChange}
          name="weight"
          value={form.weight}
          id="weight"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="neck" className={styles.label}>
          Your neck - centimeters
        </label>
        <input
          type="number"
          className={styles.input}
          placeholder="Your neck (cm):"
          onChange={handleChange}
          name="neck"
          value={form.neck}
          id="neck"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="chest" className={styles.label}>
          Your chest - centimeters
        </label>
        <input
          type="number"
          className={styles.input}
          onChange={handleChange}
          name="chest"
          value={form.chest}
          id="chest"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="rightArm" className={styles.label}>
          Your right arm - centimeters
        </label>
        <input
          type="number"
          className={styles.input}
          onChange={handleChange}
          name="rightArm"
          value={form.rightArm}
          id="rightArm"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="leftArm" className={styles.label}>
          Your left arm - centimeters
        </label>
        <input
          type="number"
          className={styles.input}
          onChange={handleChange}
          name="leftArm"
          value={form.leftArm}
          id="leftArm"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="waist" className={styles.label}>
          Your waist - centimeters
        </label>
        <input
          type="number"
          className={styles.input}
          onChange={handleChange}
          name="waist"
          value={form.waist}
          id="waist"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="abdomen" className={styles.label}>
          Your abdomen - centimeters
        </label>
        <input
          type="number"
          className={styles.input}
          onChange={handleChange}
          name="abdomen"
          value={form.abdomen}
          id="abdomen"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="hip" className={styles.label}>
          Your hip - centimeters
        </label>
        <input
          type="number"
          className={styles.input}
          onChange={handleChange}
          name="hip"
          value={form.hip}
          id="hip"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="rightThigh" className={styles.label}>
          Your right thigh - centimeters
        </label>
        <input
          type="number"
          className={styles.input}
          onChange={handleChange}
          name="rightThigh"
          value={form.rightThigh}
          id="rightThigh"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="leftThigh" className={styles.label}>
          Your left thigh - centimeters
        </label>
        <input
          type="number"
          className={styles.input}
          onChange={handleChange}
          name="leftThigh"
          value={form.leftThigh}
          id="leftThigh"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="rightCalf" className={styles.label}>
          Your right calf - centimeters
        </label>
        <input
          type="number"
          className={styles.input}
          onChange={handleChange}
          name="rightCalf"
          value={form.rightCalf}
          id="rightCalf"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="leftCalf" className={styles.label}>
          Your left calf- centimeters
        </label>
        <input
          type="number"
          className={styles.input}
          onChange={handleChange}
          name="leftCalf"
          value={form.leftCalf}
          id="leftCalf"
        />
      </div>

      <button type="submit" className={styles.button} disabled={!isComplete}>
        CALCULATE
      </button>
    </form>
  );
}
export default Form;
