import { useMemo, useState } from "react";
import users from "./api/userApi";
import UserList from "./components/UserList";


import "./App.css";

function App() {
  const [search, setSearch] = useState("");

  const filteredUsers = useMemo(() => {
    return users.filter((user) =>
      user.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div className="container">
      <h1>User Dashboard</h1>

      <input
        type="text"
        className="search"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <UserList users={filteredUsers} />
    </div>
  );
}

export default App;