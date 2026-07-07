import React from "react";

import { useLocation } from "react-router-dom";

import { LogOut } from "lucide-react";

import { useAuth } from "../context/AuthContext";

function Dashboard() {

  const auth = useAuth();

  const location = useLocation();

  console.log(location);

  function handleLogout() {
    auth.logOut();
  }

  return (
    <div className="dashboard">

      <h1>
        Welcome {auth.user}
      </h1>

      <button onClick={handleLogout}>
        <LogOut />
        Sign Out
      </button>

    </div>
  );
}

export default Dashboard;