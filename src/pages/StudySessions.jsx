import React from "react";
import StudySessionForm from "../components/StudySessionForm";

export default function StudySessions({
  subjects = [],
  sessions = [],
  addSession,
}) {
  return (
    <div className="page-container">
      <h1>Study Sessions</h1>
      <StudySessionForm subjects={subjects} addSession={addSession} />

      <h2>Recent Sessions</h2>
      {sessions.length > 0 ? (
        <ul className="study-sessions-list">
          {sessions.map((session) => {
            const subject = subjects.find(
              (s) => s.id === Number(session.subjectId)
            );
            return (
              <li
                key={session.id}
                style={{ display: "flex", justifyContent: "space-between" }}
              >
                <span>Subject: {subject ? subject.name : "Unknown"}</span>
                <span>Duration: {session.duration} mins</span>
              </li>
            );
          })}
        </ul>
      ) : (
        <p>No study sessions yet.</p>
      )}
    </div>
  );
}
