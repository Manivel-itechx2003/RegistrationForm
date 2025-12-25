/**import React from "react";

function ViewStudents({ students }) {
  return (
    <>
      <h2>Registered Students</h2>

      {students.length === 0 && <p>No records found</p>}

      <ul>
        {students.map((s) => (
          <li key={s.id}>{s.name}</li>
        ))}
      </ul>
    </>
  );
}

export default ViewStudents;**/
import React, { useState, useEffect } from "react";

function ViewStudents() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    setStudents(JSON.parse(localStorage.getItem("students")) || []);
  }, []);

  return (
    <div>
      <h3>Registered Students</h3>

      {students.length === 0 && <p>No Records Found</p>}

      {students.map((s, i) => (
        <div key={i} style={{border:"1px solid #ccc",padding:"10px",margin:"10px",borderRadius:"10px"}}>
          <p><b>Name:</b> {s.name}</p>
          <p><b>Dept:</b> {s.dept}</p>
          <p><b>Gender:</b> {s.gender}</p>
          <p><b>Languages:</b> {s.languages.join(", ")}</p>
          <p><b>Phone:</b> {s.phone}</p>
          <p><b>Suggestion:</b> {s.suggestion}</p>
        </div>
      ))}
    </div>
  );
}

export default ViewStudents;

