import React, { useState } from 'react';
import axios from 'axios';

const FeedbackForm = () => {
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
  e.preventDefault();
  const token = localStorage.getItem("token");
  try {
    const response = await fetch("http://localhost:5000/api/feedback", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ message }),
    });
    const data = await response.json();
    if (response.ok) {
      alert("Feedback submitted");
      setMessage("");
    } else {
      alert(data.message || "Failed to submit feedback");
    }
  } catch (error) {
    console.error(error);
  }
};


  return (
    <form onSubmit={handleSubmit}>
      <h4>Feedback</h4>
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Write your feedback here..."
        required
        rows={4}
        style={{ width: '100%', backgroundColor: '#fff', color: '#000' }} // white box
      />
      <br />
      <button type="submit">Submit</button>
      <p style={{ color: status === "Feedback submitted!" ? "green" : "red" }}>
        {status}
      </p>
    </form>
  );
};

export default FeedbackForm;
