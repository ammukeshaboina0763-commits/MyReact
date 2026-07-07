import React from "react";

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Home from "./components/home";
import Content from "./components/Content";


import "./App.css";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/post/:id" element={<Content />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;