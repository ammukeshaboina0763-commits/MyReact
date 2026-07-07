import React, { useState } from "react";
import "./Form.css";

export default function Form() {
  // State for form inputs
  const [formData, setFormData] = useState({
    name: "",
    feedback: "",
  });

  // State for storing submitted feedback
  const [arr, setArr] = useState([]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    // Add current feedback to array
    setArr([...arr, formData]);

    // Clear inputs
    setFormData({
      name: "",
      feedback: "",
    });
  };

  return (
    <div className="container">
      <h1>Feedback Collector</h1>

      <form onSubmit={handleSubmit}>
        {/* Name Input */}
        <label>Name:</label>

        <input
          type="text"
          name="name"
          placeholder="Your name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        {/* Feedback Input */}
        <label>Feedback:</label>

        <textarea
          name="feedback"
          placeholder="Your feedback"
          value={formData.feedback}
          onChange={handleChange}
          required
        ></textarea>

        <button type="submit">Submit</button>
      </form>

      {/* Display Feedback */}
      <div className="feedback-list">
        {arr.map((item, index) => (
          <div className="card" key={index}>
            <h3>{item.name}</h3>
            <p>{item.feedback}</p>
          </div>
        ))}
      </div>
    </div>
  );
}