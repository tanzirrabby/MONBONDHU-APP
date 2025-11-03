import React, { useState } from "react";
import "../App.css";

export default function MoodCheckIn() {
  const [mood, setMood] = useState("");
  const [entries, setEntries] = useState(() => {
    const saved = localStorage.getItem("moodEntries");
    return saved ? JSON.parse(saved) : [];
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newEntry = { date: new Date().toLocaleDateString(), mood };
    const updatedEntries = [...entries, newEntry];
    setEntries(updatedEntries);
    localStorage.setItem("moodEntries", JSON.stringify(updatedEntries));
    setMood("");
  };

  return (
    <div className="container">
      <h2>Daily Mood Check-In</h2>
      <form onSubmit={handleSubmit}>
        <input
          value={mood}
          onChange={(e) => setMood(e.target.value)}
          placeholder="আপনার আজকের মনের অবস্থা লিখুন"
          required
        />
        <button type="submit">Save</button>
      </form>
      <ul>
        {entries.map((entry, i) => (
          <li key={i}>
            {entry.date}: {entry.mood}
          </li>
        ))}
      </ul>
    </div>
  );
}
