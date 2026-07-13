import "./App.css";
import Header from "./components/Header";
import Measures from "./components/Measures";
import Graphic from "./components/Graphic";
import Analysis from "./components/Analysis";
import { useState } from "react";

import calculation from "./components/Calculation";

function App() {
  const [form, setForm] = useState({
    age: "",
    height: "",
    weight: "",
    gender: "",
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

  const [calcule, setCalcule] = useState();

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    console.log(form);
  }

  function handleFormSubmit(e) {
    e.preventDefault();
    const result = calculation(form);
    setCalcule(result);
  }

  const isComplete = Object.values(form).every(Boolean);

  return (
    <>
      <Header />
      <div className="avaliation">
        <Measures
          form={form}
          handleChange={handleChange}
          handleFormSubmit={handleFormSubmit}
          isComplete={isComplete}
        />
        <div className="graphic">
          <Graphic calcule={calcule} />
          <Analysis />
        </div>
      </div>
    </>
  );
}

export default App;
