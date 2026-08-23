import Form from "./components/Form";
import Header from "./components/Header";
import { useState } from "react";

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

  const [calcule, setCalcule] = useState(null);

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
      <Header name={"Rodrigo"} />
      <Form
        form={form}
        handleChange={handleChange}
        handleFormSubmit={handleFormSubmit}
        isComplete={isComplete}
      />
    </>
  );
}

export default App;
