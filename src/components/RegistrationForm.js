import React, { useState } from "react";

function RegistrationForm({ students, saveStudents }) {
  const [name, setName] = useState("");
  const [dept, setDept] = useState("");
  const [gender, setGender] = useState("");
  const [languages, setLanguages] = useState([]);
  const [phone, setPhone] = useState("");
  const [suggestions, setSuggestions] = useState("");

  const languageOptions = ["C", "C++", "Python", "React JS"];

  const handleLangChange = (lang) => {
    if (languages.includes(lang)) {
      setLanguages(languages.filter((l) => l !== lang));
    } else {
      setLanguages([...languages, lang]);
    }
  };

  const submit = (e) => {
    e.preventDefault();

    // Name validation
    if (!/^[A-Za-z ]+$/.test(name)) {
      alert("Name must contain alphabets only");
      return;
    }

    // Phone validation
    if (!/^[0-9]{10}$/.test(phone)) {
      alert("Phone must be 10 digits only");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name,
      dept,
      gender,
      languages,
      phone,
      suggestions,
    };

    const updated = [...students, newStudent];
    saveStudents(updated);

    alert("Student Registered Successfully!");

    // Clear form
    setName("");
    setDept("");
    setGender("");
    setLanguages([]);
    setPhone("");
    setSuggestions("");
  };

  return (
    <div className="form-wrapper">
      <h2 style={{ textAlign: "center" }}>Student Registration Form</h2>

      <form onSubmit={submit}>
        {/* NAME */}
        <label>Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          placeholder="Enter your name"
        />

        {/* DEPARTMENT */}
        <label>Department</label>
        <select value={dept} onChange={(e) => setDept(e.target.value)} required>
          <option value="">Select</option>
          <option value="CSE">CSE</option>
          <option value="IT">IT</option>
          <option value="Mech">Mech</option>
          <option value="ECE">ECE</option>
          <option value="EEE">EEE</option>
          <option value="Civil">Civil</option>
        </select>

        {/* GENDER */}
        <label>Gender</label>
        <div>
          <label>
            <input
              type="radio"
              name="gender"
              value="Male"
              checked={gender === "Male"}
              onChange={(e) => setGender(e.target.value)}
              required
            />
            &nbsp;Male
          </label>
          <br />
          <label>
            <input
              type="radio"
              name="gender"
              value="Female"
              checked={gender === "Female"}
              onChange={(e) => setGender(e.target.value)}
              required
            />
            &nbsp;Female
          </label>
        </div>

        {/* LANGUAGES */}
        <label>Languages Known</label>
        {languageOptions.map((lang) => (
          <div key={lang}>
            <label>
              <input
                type="checkbox"
                checked={languages.includes(lang)}
                onChange={() => handleLangChange(lang)}
              />
              &nbsp;{lang}
            </label>
          </div>
        ))}

        {/* PHONE */}
        <label>Phone</label>
        <input
          value={phone}
          onChange={(e) => {
            const val = e.target.value;
            if (/^[0-9]*$/.test(val)) setPhone(val);
          }}
          maxLength="10"
          placeholder="10 digit number"
          required
        />

        {/* SUGGESTIONS */}
        <div className="suggestion-section">
          <label>Suggestions</label>
          <textarea
            value={suggestions}
            onChange={(e) => setSuggestions(e.target.value)}
            rows="3"
            placeholder="Write your suggestion here"
          />

          {/* CENTERED SUBMIT BUTTON */}
          <button type="submit">Submit</button>
        </div>
      </form>
    </div>
  );
}

export default RegistrationForm;
