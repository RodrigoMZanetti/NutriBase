import { useState } from "react";
import "./Measures.css";

function Measures() {
  const [form, setForm] = useState({
    age: "",
    height: "",
    weight: "",
    neck: "",
    chest: "",
    rightArm: "",
    leftArm: "",
    waist: "",
    abdomen: "",
    hip: "",
    rightThigh: "",
    leftThigh: "",
    rightCalf: "",
    leftCalf: "",
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    console.log(form);
  }

  function handleFormSubmit(e) {
    e.preventDefault();
    console.log("TESTE");
  }

  const isComplete = Object.values(form).every(Boolean);

  return (
    <>
      <form action="" className="form" onSubmit={handleFormSubmit}>
        <input
          type="number"
          className="form__input"
          placeholder="Your age:"
          name="age"
          value={form.age}
          onChange={handleChange}
        />

        <input
          type="number"
          className="form__input"
          placeholder="Your height (cm):"
          name="height"
          value={form.height}
          onChange={handleChange}
        />
        <input
          type="number"
          className="form__input"
          placeholder="Your weight (kg):"
          onChange={handleChange}
          name="weight"
          value={form.weight}
        />
        <input
          type="number"
          className="form__input"
          placeholder="Your neck (cm):"
          onChange={handleChange}
          name="neck"
          value={form.neck}
        />
        <input
          type="number"
          className="form__input"
          placeholder="Your chest (cm):"
          onChange={handleChange}
          name="chest"
          value={form.chest}
        />
        <input
          type="number"
          className="form__input"
          placeholder="Your right arm (cm):"
          onChange={handleChange}
          name="rightArm"
          value={form.rightArm}
        />
        <input
          type="number"
          className="form__input"
          placeholder="Your left arm (cm):"
          onChange={handleChange}
          name="leftArm"
          value={form.leftArm}
        />
        <input
          type="number"
          className="form__input"
          placeholder="Your waist (cm):"
          onChange={handleChange}
          name="waist"
          value={form.waist}
        />
        <input
          type="number"
          className="form__input"
          placeholder="Your abdomen (cm):"
          onChange={handleChange}
          name="abdomen"
          value={form.abdomen}
        />
        <input
          type="number"
          className="form__input"
          placeholder="Your hip (cm):"
          onChange={handleChange}
          name="hip"
          value={form.hip}
        />
        <input
          type="number"
          className="form__input"
          placeholder="Your right thigh (cm):"
          onChange={handleChange}
          name="rightThigh"
          value={form.rightThigh}
        />
        <input
          type="number"
          className="form__input"
          placeholder="Your left thigh (cm):"
          onChange={handleChange}
          name="leftThigh"
          value={form.leftThigh}
        />
        <input
          type="number"
          className="form__input"
          placeholder="Your right calf (cm):"
          onChange={handleChange}
          name="rightCalf"
          value={form.rightCalf}
        />
        <input
          type="number"
          className="form__input"
          placeholder="Your left calf (cm):"
          onChange={handleChange}
          name="leftCalf"
          value={form.leftCalf}
        />
        <button type="submit" className="form__button" disabled={!isComplete}>
          CALCULATE
        </button>
      </form>
    </>
  );
}

export default Measures;
