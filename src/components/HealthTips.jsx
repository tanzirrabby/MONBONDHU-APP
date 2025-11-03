import React from "react";
import "../App.css";

const tips = [
  { season: "Monsoon", tip: "ডেঙ্গু প্রতিরোধের জন্য জমা পানি পরিষ্কার করুন, মশারি ব্যবহার করুন।" },
  { season: "Winter", tip: "ঠান্ডা-জ্বর হলে মুখে মাস্ক ব্যবহার করুন।" },
  { season: "Summer", tip: "ডায়রিয়া হলে ওআরএস দিন, বিশুদ্ধ পানি পান করুন।" },
];

export default function HealthTips() {
  return (
    <div className="container">
      <h2 style={{ color: "#ffbb00" }}>Seasonal Health Tips</h2>
      <ul>
        {tips.map((t, i) => (
          <li key={i}><b>{t.season}:</b> {t.tip}</li>
        ))}
      </ul>
    </div>
  );
}
