import React, { useState } from "react";
import QuestionTable from "./QuestionTable";
import QuestionForm from "./AddQuestionForm";
import "../css/AdminDashboard.css";

const AdminDashboard = ({ onLogout }) => {
  const [view, setView] = useState("home");
  const [editQuestion, setEditQuestion] = useState(null);

  const openAdd = () => {
    setEditQuestion(null);
    setView("add");
  };

  const openList = () => {
    setView("list");
  };

  const handleEdit = (q) => {
    setEditQuestion(q);
    setView("add");
  };

  const backHome = () => {
    setView("home");
    setEditQuestion(null);
  };

  const handleLogout = () => {
  // Optional: clear auth data
  localStorage.clear();
  sessionStorage.clear();

  // Redirect to login page
  window.location.replace("/login.html"); // or "/" or "/login"
};

  return (
    <div className="admin-layout">
      {/* TOP BAR */}
      <header className="admin-topbar">
        <h2>Exam Admin Panel</h2>
      
      </header>

      {/* HOME CARDS */}
      {view === "home" && (
       <div className="admin-cards">
  <div className="admin-card" onClick={openAdd}>
    <h3>Add Question</h3>
    <p>Create a new exam question</p>
  </div>

  <div className="admin-card" onClick={openList}>
    <h3>Manage Questions</h3>
    <p>View, edit or delete questions</p>
  </div>
</div>

      )}

      {/* BACK */}
      {view !== "home" && (
        <button className="back-link" onClick={backHome}>
          ← Back to Dashboard
        </button>
      )}

      {/* CONTENT */}
      {view === "add" && (
        <QuestionForm question={editQuestion} onClose={backHome} />
      )}

      {view === "list" && (
        <QuestionTable onEdit={handleEdit} isAdmin />
      )}
    </div>
  );
};

export default AdminDashboard;
