import React from "react";

export default function TextInput({ text, setText }) {
  // Handle input changes
  const handleChange = (e) => {
    setText(e.target.value);
  };

  return (
    <div className="input-box">
      <label>Type something:</label>

      <textarea
        placeholder="Start typing..."
        value={text}
        onChange={handleChange}
      ></textarea>
    </div>
  );
}