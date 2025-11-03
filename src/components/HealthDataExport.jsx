import React from "react";
import "../App.css";

const stats = {
  weeklyCheckIns: 125,
  helpRequestsByUpazila: { "Comilla": 10, "Feni": 6 },
  topTopics: ["Mental Health", "Child Vaccine"],
};

export default function HealthDataExport() {
  return (
    <div className="container">
      <h2>Health Data Export (NGO)</h2>
      <p>Total Check-ins: {stats.weeklyCheckIns}</p>
      <ul>
        {Object.entries(stats.helpRequestsByUpazila).map(([k,v],i)=>(
          <li key={i}>{k}: {v} requests</li>
        ))}
      </ul>
      <p>Popular Topics: {stats.topTopics.join(", ")}</p>
    </div>
  );
}
