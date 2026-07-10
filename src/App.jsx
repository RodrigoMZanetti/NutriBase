import "./App.css";
import Header from "./components/Header";
import Measures from "./components/Measures";
import Grafic from "./components/Grafic";
import Analysis from "./components/Analysis";
import { useState } from "react";

function App() {
  return (
    <>
      <Header />
      <div className="avaliation">
        <Measures />
        <Grafic />
        <Analysis />
      </div>
    </>
  );
}

export default App;
