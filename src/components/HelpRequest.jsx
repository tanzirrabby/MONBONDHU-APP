import React, { useState } from "react";
import "../App.css";

export default function HelpRequest() {
  const [message, setMessage] = useState("");
  const [confirmation, setConfirmation] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setConfirmation("আপনার অনুরোধ পাঠানো হয়েছে। স্বেচ্ছাসেবক ৪৮ ঘণ্টার মধ্যে যোগাযোগ করবে।");
    setMessage("");
  };

  return (
    <div className="container">
      <h2>Anonymous Help Request</h2>
      <form onSubmit={handleSubmit}>
        <textarea
          value={message}
          onChange={e => setMessage(e.target.value)}
          placeholder="আপনার সমস্যার বিবরণ দিন (নাম বা নম্বর ছাড়া)"
          required
        />
        <button type="submit">Send Request</button>
      </form>
      {confirmation && <p>{confirmation}</p>}
    </div>
  );
}
