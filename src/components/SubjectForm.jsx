import React, { useState } from "react";

export default function SubjectForm() {
  const [name, setName] = useState("");
  const [difficulty, setDifficulty] = useState(1);
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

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

      // Clear form after success
      setName("");
      setDifficulty(1);
      setDescription("");
    } catch (err) {
      console.error("Error adding subject:", err);
      setMessage("Failed to add subject");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Subject Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="number"
        placeholder="Difficulty (1-5)"
        value={difficulty}
        min={1}
        max={5}
        onChange={(e) => setDifficulty(e.target.value)}
      />
      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button type="submit">Add Subject</button>
      {message && <p>{message}</p>}
    </form>
  );
}
