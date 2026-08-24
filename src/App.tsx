import Form from "./components/Form";
import Header from "./components/Header";
import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import type { Measurements } from "./types/measurements";
import type { ChangeEvent, SubmitEvent } from "react";
import calculation from "./utils/calculation";
import Result from "./components/Result";

function App() {
  const [form, setForm] = useState<Measurements>({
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

  const [calcule, setCalcule] = useState<number | null>(null);

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleFormSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const result = calculation(form);
    setCalcule(result);
  }

  const isComplete = Object.values(form).every(Boolean);
  return (
    <>
      <BrowserRouter basename="/NutriBase">
        <Header name={"Rodrigo"} />
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Form
                  form={form}
                  handleChange={handleChange}
                  handleFormSubmit={handleFormSubmit}
                  isComplete={isComplete}
                />
                <Result calcule={calcule} />
              </>
            }
          />
          <Route path="*" element={<p>404</p>} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
