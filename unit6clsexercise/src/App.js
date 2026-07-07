import React from "react";
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

import Home from "./components/Home";
import Content from "./components/code";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />
  },

  {
    path: "/topic/:id",
    element: <Content />
  }
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;