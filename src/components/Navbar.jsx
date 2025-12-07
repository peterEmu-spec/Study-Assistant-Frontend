import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/">Dashboard</Link>
      <Link to="/subjects">Subjects</Link>
      <Link to="/study-sessions">Study Sessions</Link>
      <Link to="/habits">Habits</Link>
    </nav>
  );
}
