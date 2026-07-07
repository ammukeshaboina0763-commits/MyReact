import React from "react";

import { Link } from "react-router-dom";

import { Home, User, LogIn, LogOut, LayoutDashboard } from "lucide-react";

import { useAuth } from "../context/AuthContext";

function Navbar() {

  const auth = useAuth();

  function handleLogout() {
    auth.logOut();
  }

  return (
    <div className="navbar">

      <div className="left-nav">

        <Link to="/" className="logo">
          <Home size={28} />
          <h1>Auth Demo</h1>
        </Link>

      </div>

      <div className="right-nav">

        <Link to="/">
          <Home />
          Home
        </Link>

        {auth.user ? (
          <>

            <Link to="/dashboard">
              <LayoutDashboard />
              Dashboard
            </Link>

            <span className="username">
              <User />
              {auth.user}
            </span>

            <button onClick={handleLogout}>
              <LogOut />
              Logout
            </button>

          </>
        ) : (
          <Link to="/login">
            <LogIn />
            Login
          </Link>
        )}

      </div>

    </div>
  );
}

export default Navbar;