import React from "react";
import Dashboard from "../components/Dashboard";

export default function Home({ subjects = [], sessions = [], habits = [] }) {
  return (
    <div className="page-container">
      <h1>Welcome to Smart Study Assistant</h1>
      <Dashboard subjects={subjects} sessions={sessions} habits={habits} />
    </div>
  );
}
