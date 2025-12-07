import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Subjects from "./pages/Subjects";
import StudySessions from "./pages/StudySessions";
import Habits from "./pages/Habits";

function App() {
  const [subjects, setSubjects] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [habits, setHabits] = useState([]);

  // Fetch subjects once when app loads
  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        const res = await fetch("http://localhost:8000/subjects");
        const data = await res.json();
        // Ensure ids are numbers
        setSubjects(data.map((s) => ({ ...s, id: Number(s.id) })));
      } catch (err) {
        console.error("Error fetching subjects:", err);
      }
    };
    fetchSubjects();
  }, []);

  // Handlers for StudySessions and Habits
  const addSession = (session) => setSessions((prev) => [...prev, session]);
  const addHabit = (habit) => setHabits((prev) => [...prev, habit]);

  return (
    <>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <Home subjects={subjects} sessions={sessions} habits={habits} />
          }
        />
        <Route
          path="/subjects"
          element={<Subjects subjects={subjects} setSubjects={setSubjects} />}
        />
        <Route
          path="/study-sessions"
          element={
            <StudySessions
              subjects={subjects}
              sessions={sessions}
              addSession={addSession}
            />
          }
        />
        <Route
          path="/habits"
          element={<Habits habits={habits} addHabit={addHabit} />}
        />
      </Routes>
    </>
  );
}

export default App;
