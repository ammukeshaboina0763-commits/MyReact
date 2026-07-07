import { useState } from "react";
import "./App.css";

const users = [
  {
    id: 1,
    name: "Deekshitha",
    role: "Developer",
    email: "deeksha@gmail.com",
    phone: "1234567890",
  },
  {
    id: 2,
    name: "Srija",
    role: "UI Designer",
    email: "sri@gmail.com",
    phone: "91122334411",
  },
  {
    id: 3,
    name: "Deja",
    role: "Tester",
    email: "Teja@gmail.com",
    phone: "9876543212",
  },
  {
    id: 4,
    name: "Anjali",
    role: "Project Manager",
    email: "anjali@gmail.com",
    phone: "9876543213",
  },
];

function App() {
  const [selectedUser, setSelectedUser] = useState(null);
  const [search, setSearch] = useState("");

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  if (selectedUser) {
    return (
      <div className="profile-container">
        <button
          className="back-btn"
          onClick={() => setSelectedUser(null)}
        >
          ← Back to Home
        </button>

        <div className="profile-card">
          <div className="avatar">👤</div>

          <h1>{selectedUser.name}</h1>

          <div className="details-grid">
            <div className="detail-box">
              <h3>Role</h3>
              <p>{selectedUser.role}</p>
            </div>

            <div className="detail-box">
              <h3>User ID</h3>
              <p>{selectedUser.id}</p>
            </div>

            <div className="detail-box">
              <h3>Email</h3>
              <p>{selectedUser.email}</p>
            </div>

            <div className="detail-box">
              <h3>Phone</h3>
              <p>{selectedUser.phone}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1> User Profile Manager </h1>

      <input
        type="text"
        placeholder="Search Users..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search"
      />

      <div className="cards">
        {filteredUsers.map((user) => (
          <div key={user.id} className="card">
            <div className="avatar-small">👤</div>

            <h2>{user.name}</h2>

            <p>{user.role}</p>

            <button
              onClick={() => setSelectedUser(user)}
              className="view-btn"
            >
              View Profile
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;