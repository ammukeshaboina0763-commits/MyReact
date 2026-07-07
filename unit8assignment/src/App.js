import React, { useState } from "react";
import "./App.css";

function App() {
  const courses = [
    {
      id: 1,
      title: "Learners",
      category: "Students",
      description: "The beginner for learning.",
    },
    {
      id: 2,
      title: "Lecturers",
      category: "Teaching Staf",
      description: "help to students",
    },
    {
      id: 3,
      title: "Exam Centra",
      category: "Non Teaching Staf",
      description: "Department of examination branch",
    },
    {
      id: 4,
      title: "Watchman",
      category: "Security Guard",
      description: "protecting for college.",
    },
    {
      id: 5,
      title: "Principal",
      category: "Head Of The College",
      description: "Head Of The College.",
    },
    {
      id: 6,
      title: "Library Centra",
      category: "Non Teaching Staf",
      description: "Protrction for Library.",
    },
    {
      id: 7,
      title: "Vice Principal",
      category: "Head Of The College",
      description: "Head Of The College.",
    },
    {
      id: 8,
      title: "Aunties",
      category: "workers",
      description: "cleaning department.",
    },
  ];

  const [selectedCategory, setSelectedCategory] =
    useState("All Categories");

  const filteredCourses =
    selectedCategory === "All Categories"
      ? courses
      : courses.filter(
          (course) => course.category === selectedCategory
        );

  return (
    <div className="container">
      <h1 className="title">College Catalog</h1>

      <div className="filter-box">
        <h3>Filter by Category</h3>

        <select
          value={selectedCategory}
          onChange={(e) =>
            setSelectedCategory(e.target.value)
          }
        >
          <option>All Categories</option>
          <option>Students</option>
          <option>Teaching Staf</option>
          <option>Non Teaching Staf</option>
          <option>Security Guard</option>
          <option>Head Of The College</option>
          <option>workers</option>
        </select>
      </div>

      <div className="course-grid">
        {filteredCourses.map((course) => (
          <div className="card" key={course.id}>
            <h2>{course.title}</h2>

            <p className="category">
              {course.category}
            </p>

            <p>{course.description}</p>

            <button>Learn More →</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;