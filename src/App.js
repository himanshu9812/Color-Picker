// src/App.js
import React from "react";
import HSL from "./components/HSL.js";
import RGB from "./components/RGB.js";
import HEX from "./components/HEX.js";

const App = () => {
  return (
    <div className="App-container">
      <HSL />
      <RGB/>
      <HEX/>
    </div>
  );
};

export default App;
