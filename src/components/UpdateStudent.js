/**import React, { useState } from "react";

function UpdateStudent({ students, saveStudents }) {
  const [selected, setSelected] = useState("");
  const [editName, setEditName] = useState("");

  const selectStudent = (id) => {
    setSelected(id);
    const s = students.find((x) => x.id === Number(id));
    setEditName(s?.name || "");
  };

  const updateStudent = () => {
    if (!selected) return;

    const updated = students.map((s) =>
      s.id === Number(selected) ? { ...s, name: editName } : s
    );

    saveStudents(updated);
    alert("Updated Successfully!");
  };

  const deleteStudent = () => {
    if (!selected) return;

    if (window.confirm("Delete this student?")) {
      const updated = students.filter((s) => s.id !== Number(selected));
      saveStudents(updated);
      setSelected("");
      setEditName("");
      alert("Record Deleted");
    }
  };

  return (
    <>
      <h2>Admin Update / Delete</h2>

      <label>Select Student</label>
      <select value={selected} onChange={(e) => selectStudent(e.target.value)}>
        <option value="">-- Select --</option>
        {students.map((s) => (
          <option key={s.id} value={s.id}>
            {s.name}
          </option>
        ))}
      </select>

      {selected && (
        <>
          <label>Edit Name</label>
          <input
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
          />

          <div className="btn-row">
            <button onClick={updateStudent}>Update</button>
            <button onClick={deleteStudent}>Delete</button>
          </div>
        </>
      )}
    </>
  );
}

export default UpdateStudent; **/

import React, { useState, useEffect } from "react";

function UpdateStudent() {
  const ADMIN = "admin";
  const PASS = "1234";

  const [auth, setAuth] = useState(false);
  const [students, setStudents] = useState([]);
  const [index, setIndex] = useState("");
  const [form, setForm] = useState({});
  const [selectedUser, setSelectedUser] = useState("");

  // Load students from localStorage on mount
  useEffect(() => {
    setStudents(JSON.parse(localStorage.getItem("students")) || []);
  }, []);

  const login = () => {
    let u = prompt("Admin Username");
    let p = prompt("Admin Password");
    if (u === ADMIN && p === PASS) setAuth(true);
    else alert("Access Denied");
  };

  const load = (i) => {
    setIndex(i);
    setForm(students[i]);
  };

  const handle = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleLang = (e) => {
    const { value, checked } = e.target;
    let l = [...form.languages];
    if (checked) l.push(value);
    else l = l.filter((v) => v !== value);
    setForm({ ...form, languages: l });
  };

  const update = () => {
    let data = [...students];
    data[index] = form;
    localStorage.setItem("students", JSON.stringify(data));
    setStudents(data);
    alert("Updated Successfully");
  };

  const del = () => {
    if (!window.confirm("Do you want to delete this record?")) return;

    let data = [...students];
    data.splice(index, 1);
    localStorage.setItem("students", JSON.stringify(data));
    setStudents(data);
    setIndex("");
    setForm({});
    alert("Deleted Successfully");
  };

  // Update form when selected user changes (ESLint safe)
  useEffect(() => {
    const i = students.findIndex((s) => s.name === selectedUser);
    if (i !== -1) {
      setIndex(i);
      setForm(students[i]);
    }
  }, [selectedUser, students]);

  if (!auth)
    return (
      <button className="green-btn" onClick={login}>
        Login as Admin
      </button>
    );

  return (
    <div className="admin-container">
      <h2>Admin Update / Delete</h2>

      <div className="form-grid">
        <label>Select User</label>
        <select
          value={selectedUser}
          onChange={(e) => setSelectedUser(e.target.value)}
        >
          <option value="">Select</option>
          {students.map((u) => (
            <option key={u.name} value={u.name}>
              {u.name}
            </option>
          ))}
        </select>

        <label>Name</label>
        <input name="name" value={form.name || ""} onChange={handle} />

        <label>Department</label>
        <select
          name="department"
          value={form.department || ""}
          onChange={handle}
        >
          <option value="CSE">CSE</option>
          <option value="ECE">ECE</option>
          <option value="EEE">EEE</option>
          <option value="IT">IT</option>
        </select>

        <label>Gender</label>
        <div
          style={{
            display: "flex",
            gap: "15px",
            alignItems: "center",
          }}
        >
          <label>
            <input
              type="radio"
              checked={form.gender === "Male"}
              onChange={() => setForm({ ...form, gender: "Male" })}
            />{" "}
            Male
          </label>
          <label>
            <input
              type="radio"
              checked={form.gender === "Female"}
              onChange={() => setForm({ ...form, gender: "Female" })}
            />{" "}
            Female
          </label>
        </div>

        <label>Languages</label>
        <div>
          {["C", "C++", "Python", "React JS"].map((lang) => (
            <label key={lang} style={{ marginRight: "12px" }}>
              <input
                type="checkbox"
                value={lang}
                checked={form.languages?.includes(lang) || false}
                onChange={handleLang}
              />{" "}
              {lang}
            </label>
          ))}
        </div>

        <label>Phone</label>
        <input name="phone" value={form.phone || ""} onChange={handle} />

        <label>Suggestions</label>
        <textarea
          name="suggestions"
          value={form.suggestions || ""}
          onChange={handle}
        ></textarea>
      </div>

      <div className="btn-row">
        <button className="btn" onClick={update}>
          Update
        </button>
        <button className="btn delete" onClick={del}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default UpdateStudent;

