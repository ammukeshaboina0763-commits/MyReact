import React from "react";
import { useParams, Link } from "react-router-dom";
import students from "../data";

function Content() {

  const { id } = useParams();

  const student = students.find(
    (item) => item.id === Number(id)
  );

  if (!student) {
    return <h2>Student Not Found</h2>;
  }

  return (
    <div className="details">

      <h1>{student.name}</h1>

      <p><strong>Age:</strong> {student.age}</p>

      <p><strong>Course:</strong> {student.course}</p>

      <p><strong>Gender:</strong> {student.gender}</p>

      <p><strong>Email:</strong> {student.email}</p>

      <p><strong>College:</strong> {student.college}</p>

      <p><strong>About:</strong> {student.about}</p>

      <Link to="/" className="back-btn">
        Back
      </Link>

    </div>
  );
}

export default Content;