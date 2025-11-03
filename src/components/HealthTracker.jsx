import React, { useState } from "react";
import "../App.css";

export default function HealthTracker() {
  const [birthDate, setBirthDate] = useState("");

  const vaccineSchedule = [
    { name: "BCG", days: 0 },
    { name: "Penta", days: 42 },
  ];

  function generateReminders(date) {
    if (!date) return [];
    const bd = new Date(date);
    return vaccineSchedule.map(v => ({
      name: v.name,
      due: new Date(bd.getTime() + v.days*24*60*60*1000).toLocaleDateString(),
    }));
  }

  return (
    <div className="container">
      <h2>Maternal & Child Health Tracker</h2>
      <input
        type="date"
        value={birthDate}
        onChange={e => setBirthDate(e.target.value)}
        placeholder="শিশুর জন্ম তারিখ"
      />
      <ul>
        {generateReminders(birthDate).map((r, idx) => (
          <li key={idx}>Vaccine: {r.name}, Due: {r.due}</li>
        ))}
      </ul>
    </div>
  );
}
