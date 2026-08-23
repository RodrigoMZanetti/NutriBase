import styles from "./Form.module.css";

function Form({ form, handleChange, handleFormSubmit, isComplete }) {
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

      <label htmlFor="age">Your age</label>
      <input
        type="number"
        className={styles.input}
        name="age"
        value={form.age}
        onChange={handleChange}
      />

      <label htmlFor="height">Your height - centimeters</label>
      <input
        type="number"
        className={styles.input}
        name="height"
        value={form.height}
        onChange={handleChange}
      />

      <label htmlFor="weight">Your weight - Kg</label>
      <input
        type="number"
        className={styles.input}
        onChange={handleChange}
        name="weight"
        value={form.weight}
      />

      <label htmlFor="neck">Your neck - centimeters</label>
      <input
        type="number"
        className={styles.input}
        placeholder="Your neck (cm):"
        onChange={handleChange}
        name="neck"
        value={form.neck}
      />

      <label htmlFor="chest">Your chest - centimeters</label>
      <input
        type="number"
        className={styles.input}
        onChange={handleChange}
        name="chest"
        value={form.chest}
      />

      <label htmlFor="rightArm">Your right arm - centimeters</label>
      <input
        type="number"
        className={styles.input}
        onChange={handleChange}
        name="rightArm"
        value={form.rightArm}
      />

      <label htmlFor="leftArm">Your left arm - centimeters</label>
      <input
        type="number"
        className={styles.input}
        onChange={handleChange}
        name="leftArm"
        value={form.leftArm}
      />

      <label htmlFor="waist">Your waist - centimeters</label>
      <input
        type="number"
        className={styles.input}
        onChange={handleChange}
        name="waist"
        value={form.waist}
      />

      <label htmlFor="abdomen">Your abdomen - centimeters</label>
      <input
        type="number"
        className={styles.input}
        onChange={handleChange}
        name="abdomen"
        value={form.abdomen}
      />

      <label htmlFor="hip">Your hip - centimeters</label>
      <input
        type="number"
        className={styles.input}
        onChange={handleChange}
        name="hip"
        value={form.hip}
      />

      <label htmlFor="rightThigh">Your right thigh - centimeters</label>
      <input
        type="number"
        className={styles.input}
        onChange={handleChange}
        name="rightThigh"
        value={form.rightThigh}
      />

      <label htmlFor="leftThigh">Your left thigh - centimeters</label>
      <input
        type="number"
        className={styles.input}
        onChange={handleChange}
        name="leftThigh"
        value={form.leftThigh}
      />

      <label htmlFor="rightCalf">Your right calf - centimeters</label>
      <input
        type="number"
        className={styles.input}
        onChange={handleChange}
        name="rightCalf"
        value={form.rightCalf}
      />

      <label htmlFor="leftCalf">Your left calf- centimeters</label>
      <input
        type="number"
        className={styles.input}
        onChange={handleChange}
        name="leftCalf"
        value={form.leftCalf}
      />
      <button type="submit" className="form__button" disabled={!isComplete}>
        CALCULATE
      </button>
    </form>
  );
}
export default Form;
