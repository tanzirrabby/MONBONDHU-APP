import React from "react";
import "../App.css";

const symptoms = [
  {
    name: "Diarrhea",
    sign: "৩ দিনের বেশি ডায়রিয়া, রক্তাক্ত পায়খানা, খুব শুকনো মুখ হলে ডাক্তারের কাছে যান।"
  },
  {
    name: "Chest Pain",
    sign: "বুকে ব্যথা উপেক্ষা করবেন না। জরুরি চিকিৎসা দরকার হতে পারে।"
  },
];

export default function SymptomGuide() {
  return (
    <div className="container">
      <h2>Symptom Awareness Guide</h2>
      <ul>
        {symptoms.map((s, i) => (
          <li key={i}><b>{s.name}:</b> {s.sign}</li>
        ))}
      </ul>
    </div>
  );
}
