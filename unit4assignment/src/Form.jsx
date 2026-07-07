import React, { useState } from "react";
import "./form.css";

export default function Form() {
  // State for form inputs
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    course: "",
    gender: "",
    agree: false,
  });

  // State for registered students
  const [students, setStudents] = useState([]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Add student data to array
    setStudents([...students, formData]);

    // Reset form
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      course: "",
      gender: "",
      agree: false,
    });
  };

  return (
    <div className="container">
      <h1>Student Registration Portal</h1>

      <form onSubmit={handleSubmit}>
        {/* Full Name */}
        <label>Full Name:</label>

        <input
          type="text"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          required
        />

        {/* Email */}
        <label>Email:</label>

        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        {/* Phone */}
        <label>Phone Number:</label>

        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        {/* Course */}
        <label>Course:</label>

        <input
          type="text"
          name="course"
          value={formData.course}
          onChange={handleChange}
          required
        />

        {/* Gender */}
        <div className="gender-box">
          <label>Gender:</label>

          <input
            type="radio"
            name="gender"
            value="Male"
            checked={formData.gender === "Male"}
            onChange={handleChange}
          />

          <span>Male</span>

          <input
            type="radio"
            name="gender"
            value="Female"
            checked={formData.gender === "Female"}
            onChange={handleChange}
          />

          <span>Female</span>
        </div>

        {/* Checkbox */}
        <div className="checkbox-box">
          <input
            type="checkbox"
            name="agree"
            checked={formData.agree}
            onChange={handleChange}
            required
          />

          <span>I agree to the terms and conditions</span>
        </div>

        <button type="submit">Register</button>
      </form>

      {/* Registered Students */}
      <div className="student-list">
        <h2>Registered Students</h2>

        {students.map((student, index) => (
          <div className="card" key={index}>
            <h3>{student.fullName}</h3>

            <p>
              <strong>Email:</strong> {student.email}
            </p>

            <p>
              <strong>Phone:</strong> {student.phone}
            </p>

            <p>
              <strong>Course:</strong> {student.course}
            </p>

            <p>
              <strong>Gender:</strong> {student.gender}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}