import React, { useState } from "react";

export default function StudySessionForm({ subjects = [], addSession }) {
  const [subjectId, setSubjectId] = useState("");
  const [duration, setDuration] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!subjectId || !duration) return;
    addSession({ id: Date.now(), subjectId, duration, date: new Date() });
    setDuration("");
    setSubjectId("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <select value={subjectId} onChange={(e) => setSubjectId(e.target.value)}>
        <option value="">Select Subject</option>
        {subjects.map((subj) => (
          <option key={subj.id} value={subj.id}>
            {subj.name}
          </option>
        ))}
      </select>
      <input
        type="number"
        placeholder="Duration (minutes)"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
      />
      <button type="submit">Add Session</button>
    </form>
  );
}
