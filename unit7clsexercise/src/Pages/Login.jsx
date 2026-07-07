import React, {
  useEffect,
  useState,
} from "react";

import {
  useLocation,
  useNavigate,
} from "react-router-dom";

import { User, LogIn } from "lucide-react";

import { useAuth } from "../context/AuthContext";

function Login() {

  const [name, setName] = useState("");

  const auth = useAuth();

  const navigate = useNavigate();

  const location = useLocation();

  console.log("location from login", location);

  const redirectPath =
    location.state?.path || "/dashboard";

  console.log(redirectPath);

  function handleLogin() {

    if (!name) {
      alert("Please enter your name");
      return;
    }

    auth.login(name);

    navigate(redirectPath, {
      replace: true,
    });
  }

  useEffect(() => {
    console.log(auth.user);
  }, [auth.user]);

  return (
    <div className="login-page">

      <div className="login-card">

        <h1>Welcome Back</h1>

        <div className="input-box">

          <User />

          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
          />

        </div>

        <button onClick={handleLogin}>
          <LogIn />
          Sign In
        </button>

      </div>

    </div>
  );
}

export default Login;