import styles from "./Form.module.css";
import type { ChangeEvent, SubmitEvent } from "react";
import type { Measurements } from "../types/measurements";
import Field from "./Field";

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

      <Field
        name="age"
        label="Your age"
        value={form.age}
        handleChange={handleChange}
      />
      <Field
        name="height"
        label="Your height - centimeters"
        value={form.height}
        handleChange={handleChange}
      />

      <Field
        name="weight"
        label=" Your weight - Kg"
        value={form.weight}
        handleChange={handleChange}
      />

      <Field
        name="neck"
        label="Your neck - centimeters"
        value={form.neck}
        handleChange={handleChange}
      />
      <Field
        name="chest"
        label="Your chest - centimeters"
        value={form.chest}
        handleChange={handleChange}
      />
      <Field
        name="rightArm"
        label="Your right arm - centimeters"
        value={form.rightArm}
        handleChange={handleChange}
      />
      <Field
        name="leftArm"
        label="Your left arm - centimeters"
        value={form.leftArm}
        handleChange={handleChange}
      />
      <Field
        name="waist"
        label="Your waist - centimeters"
        value={form.waist}
        handleChange={handleChange}
      />
      <Field
        name="abdomen"
        label="Your abdomen - centimeters"
        value={form.abdomen}
        handleChange={handleChange}
      />
      <Field
        name="hip"
        label="Your hip - centimeters"
        value={form.hip}
        handleChange={handleChange}
      />
      <Field
        name="rightThigh"
        label="Your right thigh - centimeters"
        value={form.rightThigh}
        handleChange={handleChange}
      />
      <Field
        name="leftThigh"
        label="Your left thigh - centimeters"
        value={form.leftThigh}
        handleChange={handleChange}
      />
      <Field
        name="rightCalf"
        label="Your right calf - centimeters"
        value={form.rightCalf}
        handleChange={handleChange}
      />
      <Field
        name="leftCalf"
        label="Your left calf - centimeters"
        value={form.leftCalf}
        handleChange={handleChange}
      />

      <button type="submit" className={styles.button} disabled={!isComplete}>
        CALCULATE
      </button>
    </form>
  );
}
export default Form;
