import React, { useState } from "react";
import TextInput from "./components/CharacterInput";
import CharacterStats from "./components/CharacterStats";
import "./App.css";

export default function App() {
  // Parent state
  const [text, setText] = useState("");

  return (
    <div className="container">
      <div className="card">
        <h1>Live Character Counter</h1>

        {/* Input Component */}
        <TextInput text={text} setText={setText} />

        {/* Stats Component */}
        <CharacterStats text={text} />
      </div>
    </div>
  );
}