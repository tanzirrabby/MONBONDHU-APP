import React, { useState } from "react";

export default function VoiceAssistant() {
  const [input, setInput] = useState("");
  const [reply, setReply] = useState("");

  // Health Q&A logic -- can expand with AI or API
  const healthReplies = {
    "What is dengue?": "Dengue is a mosquito-borne viral disease. Protect by avoiding standing water.",
    "How to stop diarrhea?": "Drink ORS and see a doctor if it lasts more than 3 days.",
    "What is a healthy diet?": "Eat fruits, vegetables, and drink clean water."
    // Add more or use backend/AI
  };

  // Voice recognition
  const startListening = () => {
    const recognition = window.SpeechRecognition 
                        || window.webkitSpeechRecognition;
    if (!recognition) {
      alert("SpeechRecognition not supported in your browser");
      return;
    }
    const recog = new recognition();
    recog.lang = "en-US";   // For Bangla, use "bn-BD"
    recog.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
      // Find reply or fallback
      const resp = healthReplies[transcript] || "Sorry, I do not know. Please ask a health professional.";
      setReply(resp);
      speak(resp);
    };
    recog.start();
  };

  // Text-to-Speech
  const speak = (text) => {
    const synth = window.speechSynthesis;
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-US"; // For Bangla, use "bn-BD"
    synth.speak(utter);
  };

  return (
    <div className="container">
      <h2>Voice-First Health Assistant</h2>
      <button onClick={startListening}>🎤 Ask by voice</button>
      <div style={{ margin: "1.5rem 0" }}>
        {input && <p><b>Heard:</b> {input}</p>}
        {reply && <p><b>Reply:</b> {reply}</p>}
      </div>
    </div>
  );
}
