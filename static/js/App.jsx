import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home from "./components/home";
import LoginPage from "./components/loginPage";
import SignupPage from "./components/signupPage";
import Dashboard from "./components/dashboard";

import "../css/output.css";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* La route racine "/" et "/home" affichent la page Home */}
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        
        {/* Autres pages */}
        <Route path="/connexion" element={<LoginPage />} />
        <Route path="/inscription" element={<SignupPage />} />
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Redirection automatique vers home ("/") pour toute autre URL */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

const rootElement = document.getElementById("root");
if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}