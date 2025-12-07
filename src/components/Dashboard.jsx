import React from "react";

export default function Dashboard({
  subjects = [],
  sessions = [],
  habits = [],
}) {
  return (
    <div>
      <div className="dashboard-card">
        <h3>Subjects</h3>
        {subjects.length > 0 ? (
          <ul>
            {subjects.map((s) => (
              <li key={s.id}>{s.name}</li>
            ))}
          </ul>
        ) : (
          <p>No subjects added yet.</p>
        )}
      </div>

      <div className="dashboard-card">
        <h3>Study Sessions</h3>
        {sessions.length > 0 ? (
          <ul>
            {sessions.map((s) => (
              <li key={s.id}>
                {`Subject ID: ${s.subjectId}, Duration: ${s.duration} mins`}
              </li>
            ))}
          </ul>
        ) : (
          <p>No study sessions yet.</p>
        )}
      </div>

      <div className="dashboard-card">
        <h3>Habits</h3>
        {habits.length > 0 ? (
          <ul>
            {habits.map((h) => (
              <li key={h.id}>{`${h.name} - ${h.frequency}`}</li>
            ))}
          </ul>
        ) : (
          <p>No habits added yet.</p>
        )}
      </div>
    </div>
  );
}
