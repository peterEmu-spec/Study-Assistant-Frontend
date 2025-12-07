import React from "react";
import HabitForm from "../components/HabitForm";

export default function Habits({ habits = [], addHabit }) {
  return (
    <div className="page-container">
      <h1>Study Habits</h1>
      <HabitForm addHabit={addHabit} />

      <h2>Your Habits</h2>
      {habits.length > 0 ? (
        <ul>
          {habits.map((habit) => (
            <li key={habit.id}>
              {habit.name} - {habit.frequency}
            </li>
          ))}
        </ul>
      ) : (
        <p>No habits added yet.</p>
      )}
    </div>
  );
}
