import React, { useState, useEffect } from "react";
import "./App.css";
import RegistrationForm from "./components/RegistrationForm";
import ViewStudents from "./components/ViewStudents";
import UpdateStudent from "./components/UpdateStudent";

function App() {
  const [page, setPage] = useState("register");
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("students")) || [];
    setStudents(saved);
  }, []);

  const saveStudents = (updated) => {
    setStudents(updated);
    localStorage.setItem("students", JSON.stringify(updated));
  };

  return (
    <div>
      <h1 className="title">Student Job Registration Portal</h1>

      <div className="navbar">
        <span className="nav-link" onClick={() => setPage("register")}>
          Register
        </span>

        <div className="dropdown">
          <button className="dropbtn">More Pages ▾</button>
          <div className="dropdown-content">
            <span onClick={() => setPage("view")}>View Students</span>
            <span onClick={() => setPage("admin")}>Admin Update</span>
          </div>
        </div>
      </div>

      <div className="container">
        {page === "register" && (
          <RegistrationForm students={students} saveStudents={saveStudents} />
        )}
        {page === "view" && <ViewStudents students={students} />}
        {page === "admin" && (
          <UpdateStudent students={students} saveStudents={saveStudents} />
        )}
      </div>
    </div>
  );
}

export default App;
