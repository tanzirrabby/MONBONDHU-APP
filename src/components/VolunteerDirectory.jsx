import React from "react";
import "../App.css";

const volunteers = [
  { name: "রানা", skills: "Mental Health, Maternal", phone: "0123456789" },
];

export default function VolunteerDirectory() {
  return (
    <div className="container">
      <h2>Volunteer Health Workers</h2>
      <ul>
        {volunteers.map((v, i) => (
          <li key={i}>
            {v.name} ({v.skills}) - Contact: {v.phone}
          </li>
        ))}
      </ul>
    </div>
  );
}
