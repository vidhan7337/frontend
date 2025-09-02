import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NewQuestion from "./pages/NewQuestion.jsx";
import QuestionDetail from "./pages/QuestionDetail";
import Profile from "./pages/Profile";
import TopUsers from "./pages/TopUsers";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <div className="container-page">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/questions/new" element={<NewQuestion />} />
            <Route path="/questions/:id" element={<QuestionDetail />} />
            <Route path="/profile/:id" element={<Profile />} />
            <Route path="/top-users" element={<TopUsers />} />
          </Routes>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}
