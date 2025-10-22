import axios from 'axios';
import React, { useState } from 'react';
import '../Css/DemoComponent.css'; // CSS file import kiya

export default function DemoComponent() {
  const [shoque, setques] = useState('');
  const [showans, setans] = useState('');

  const handleSubmit = async () => {
    if (!shoque || !showans) {
      alert('Please fill both question and answer');
      return;
    }

    try {
      await axios.post('http://localhost:8080/demo/Post', {
        question: shoque,
        answers: showans,
      });
      alert('Submitted Successfully');
      setques('');
      setans('');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="demo-container">
      <h1 className="demo-title">🧠 Chatbox</h1>
      <div className="queans">
        <input
          type="text"
          placeholder="Add Question"
          value={shoque}
          onChange={(e) => setques(e.target.value)}
        />
        <input
          type="text"
          placeholder="Add Answer"
          value={showans}
          onChange={(e) => setans(e.target.value)}
        />
        <button onClick={handleSubmit}>Submit</button>
      </div>
    </div>
  );
}
