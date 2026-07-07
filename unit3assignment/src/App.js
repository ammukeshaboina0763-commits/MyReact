import React, { useState } from "react";

export default function TeamMembers() {
  const [members, setMembers] = useState([
    {
      id: 1,
      name: "Deekshitha",
      role: "Frontend Intern",
      available: true,
    },
    {
      id: 2,
      name: "Srija",
      role: "Backend Intern",
      available: false,
    },
    {
      id: 3,
      name: "Ankitha",
      role: "Team Lead",
      available: true,
    },
  ]);

  // Toggle availability
  const toggleAvailability = (id) => {
    setMembers((prevMembers) =>
      prevMembers.map((member) =>
        member.id === id
          ? { ...member, available: !member.available }
          : member
      )
    );
  };

  // Count available members
  const availableCount = members.filter(
    (member) => member.available
  ).length;

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Team Members</h1>

      <p style={styles.availableText}>
        ✅ Available: {availableCount} / {members.length}
      </p>

      {members.map((member) => (
        <div key={member.id} style={styles.card}>
          <h2>{member.name}</h2>

          <p>
            <strong>Role:</strong> {member.role}
          </p>

          <p>
            <strong>Status:</strong>{" "}
            {member.available ? "✅ Available" : "❌ Not Available"}
          </p>

          <button
            style={styles.button}
            onClick={() => toggleAvailability(member.id)}
          >
            Toggle Availability
          </button>
        </div>
      ))}
    </div>
  );
}

const styles = {
  container: {
    backgroundColor: "#f2f2f2",
    minHeight: "100vh",
    padding: "20px",
    textAlign: "center",
  },

  heading: {
    fontSize: "40px",
    marginBottom: "10px",
  },

  availableText: {
    fontSize: "20px",
    marginBottom: "30px",
  },

  card: {
    backgroundColor: "white",
    width: "300px",
    margin: "20px auto",
    padding: "30px",
    borderRadius: "10px",
    boxShadow: "0 0 8px rgba(0,0,0,0.2)",
  },

  button: {
    marginTop: "15px",
    padding: "10px 18px",
    backgroundColor: "#0d6efd",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};