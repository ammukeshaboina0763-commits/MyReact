import React, { useState } from "react";
import "./App.css";

function App() {
  const [notes, setNotes] = useState([
    "This is your first note",
    "Welcome to the notes app!"
  ]);

  const [text, setText] = useState("");

  const addNote = () => {
    if (text.trim() === "") return;
    setNotes([...notes, text]);
    setText("");
  };

  return (
    <div>

      {/* Navbar */}
      <div className="navbar">
        Nav
      </div>

      {/* Notes */}
      <div className="notes">
        {notes.map((n, i) => (
          <div className="card" key={i}>
            {n}
          </div>
        ))}
      </div>

      {/* Input box */}
      <div className="inputBox">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type your note..."
        />

        <button onClick={addNote}>+</button>
      </div>

    </div>
  );
}

export default App;