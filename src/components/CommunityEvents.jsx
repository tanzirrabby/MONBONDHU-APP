import React from "react";
import "../App.css";

const events = [
  { date: "Nov 10", type: "Health Camp", location: "Local School" },
  { date: "Nov 12", type: "Vaccination Drive", location: "Clinic" },
];

export default function CommunityEvents() {
  return (
    <div className="container">
      <h2>Community Health Events</h2>
      <ul>
        {events.map((e, i) => (
          <li key={i}>{e.date} - {e.type} @ {e.location}</li>
        ))}
      </ul>
    </div>
  );
}
