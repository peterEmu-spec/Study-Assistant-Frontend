import React, { useState } from "react";

export default function Subjects({ subjects, setSubjects }) {
  const [name, setName] = useState("");
  const [difficulty, setDifficulty] = useState(1);
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

  // Add new subject
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name) return;

    try {
      const res = await fetch("http://localhost:8000/subjects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, difficulty, description }),
      });

      const data = await res.json();
      setMessage(data.message);

      if (data.subject) {
        setSubjects([...subjects, data.subject]);
      }

      setName("");
      setDifficulty(1);
      setDescription("");
    } catch (err) {
      console.error(err);
      setMessage("Failed to add subject");
    }
  };

  // Delete subject
  const handleDelete = async (id) => {
    try {
      const res = await fetch(`http://localhost:8000/subjects/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      setMessage(data.message);

      setSubjects(subjects.filter((s) => s.id !== id));
    } catch (err) {
      console.error(err);
      setMessage("Failed to delete subject");
    }
  };

  return (
    <div className="page-container">
      <h1>Manage Subjects</h1>

      <form onSubmit={handleSubmit}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Subject Name"
          required
        />
        <input
          type="number"
          value={difficulty}
          min={1}
          max={5}
          onChange={(e) => setDifficulty(Number(e.target.value))}
        />
        <input
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
        />
        <button type="submit">Add Subject</button>
      </form>

      {message && <p>{message}</p>}

      <ul>
        {subjects.map((s) => (
          <li
            key={s.id}
            style={{ display: "flex", justifyContent: "space-between" }}
          >
            <span>
              {s.name} (Difficulty: {s.difficulty}) — {s.description}
            </span>
            <button onClick={() => handleDelete(s.id)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
