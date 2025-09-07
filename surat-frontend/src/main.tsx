// Bootstrap (CSS & JS bundle)
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import "./index.css";

import Login from "./pages/Login";
import Admin from "./pages/Admin";
import Mahasiswa from "./pages/Mahasiswa";

type Role = "admin" | "mahasiswa";

const getUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    return null;
  }
};

const Protected = ({ role, children }: { role: Role; children: JSX.Element }) => {
  const user = getUser();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== role) return <Navigate to={`/${user.role}`} replace />;
  return children;
};

const router = createBrowserRouter([
  { path: "/", element: <Navigate to="/login" replace /> },
  { path: "/login", element: <Login /> },
  {
    path: "/admin",
    element: (
      <Protected role="admin">
        <Admin />
      </Protected>
    ),
  },
  {
    path: "/mahasiswa",
    element: (
      <Protected role="mahasiswa">
        <Mahasiswa />
      </Protected>
    ),
  },
  // fallback: apa pun yang tidak dikenal -> login
  { path: "*", element: <Navigate to="/login" replace /> },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
