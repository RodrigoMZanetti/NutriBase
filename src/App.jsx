import "./App.css";
import Header from "./components/Header";
import Measures from "./components/Measures";
import Graphic from "./components/Graphic";
import Analysis from "./components/Analysis";
import Ilustrations from "./components/Ilustrations";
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
      <div className="app">
        <div className="measures">
          <Measures
            form={form}
            handleChange={handleChange}
            handleFormSubmit={handleFormSubmit}
            isComplete={isComplete}
          />
        </div>

        <div className="results">
          <Graphic calcule={calcule} />
          <Analysis />
        </div>
      </div>
      <div className="images">
        <Ilustrations />
      </div>
    </>
  );
}

export default App;
