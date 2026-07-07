import React from "react";
import { Link } from "react-router-dom";
import students from "../data";

function Home() {
  return (
    <div className="container">

      <h1>User Directory</h1>

      {
        students.map((student) => (
          <Link
            to={`/topic/${student.id}`}
            key={student.id}
            className="card"
          >
            <span>👤</span>
            <p>{student.name}</p>
          </Link>
        ))
      }

    </div>
  );
}

export default Home;