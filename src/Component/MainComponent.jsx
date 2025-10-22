import React, { useState } from "react";
import "../Css/MainCss.css";
import axios from "axios";

export default function MainComponent() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    setChat((prev) => [...prev, { sender: "user", text: message }]);

    try {
      const res = await axios.post("http://localhost:8080/api/chat", { message });
      setChat((prev) => [...prev, { sender: "bot", text: res.data.reply }]);
    } catch (err) {
      console.error(err);
      setChat((prev) => [...prev, { sender: "bot", text: "Error connecting to server." }]);
    }

    setMessage(""); 
  };

  return (
    <div>
      <div className="chatbot">
        <h1>Chatbot</h1>

        <div className="chatbox">
            {message=="" && chat.length===0 &&
             <div className="bot-">Hello! How can I assist you today?</div>}
          {chat.map((msg, index) => (
            <div
              
              key={index}
              className={msg.sender === "user" ? "user-msg" : "bot-msg"}
            >
                
              <strong>{msg.sender === "user" ? "You" : "Bot"}:</strong> {msg.text}
            </div>
          ))}
        </div>

        <div className="midchat">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your message..."
          />
          <button onClick={sendMessage}>Send</button>
        </div>
      </div>
    </div>
  );
}
