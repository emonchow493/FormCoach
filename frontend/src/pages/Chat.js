import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import styles from "./Chat.module.css";

const Chat = () => {
  const [messages, setMessages] = useState([
    { sender: "ai", text: "Hi! I'm FormCoach AI. Ask me anything about exercise form, technique, or fitness advice!" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    const seed = localStorage.getItem("seed_ai_message");
    if (seed) {
      setMessages((msgs) => [...msgs, { sender: "ai", text: seed }]);
      localStorage.removeItem("seed_ai_message");
    }
  }, []);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = { sender: "user", text: input };
    setMessages((msgs) => [...msgs, userMsg]);
    setLoading(true);
    const toSend = input;
    setInput("");

    try {
      console.log("Sending message to:", "http://localhost:5002/api/chat/");
      const res = await axios.post("http://localhost:5002/api/chat/", { message: toSend });
      console.log("Response received:", res);
      const reply = res?.data?.response || "Sorry, I didn't get that.";
      setMessages((msgs) => [...msgs, { sender: "ai", text: reply }]);
    } catch (err) {
      console.error("Chat error:", err);
      console.error("Error response:", err?.response);
      console.error("Error message:", err?.message);
      setMessages((msgs) => [
        ...msgs,
        { sender: "ai", text: "Sorry, I'm having trouble connecting right now. Please try again in a moment." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.chat}>
      <section className={styles["chat-section"]}>
        <h2>AI Fitness Chat</h2>
        <p className={styles.chatDescription}>
          Get instant feedback on your exercise form, ask fitness questions, or get personalized workout advice.
        </p>
        <div className={styles["chat-container"]}>
          <div className={styles["chat-messages"]}>
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`${styles.message} ${msg.sender === "user" ? styles.user : styles.ai}`}
              >
                {msg.text}
              </div>
            ))}
            {loading && (
              <div className={`${styles.message} ${styles.ai} ${styles.typing}`}>
                <div className={styles.typingIndicator}>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>
          <form className={styles["chat-input"]} onSubmit={sendMessage}>
            <input
              type="text"
              placeholder="Ask about exercise form, technique, or get fitness advice..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading}
              className={styles.chatInputField}
            />
            <button 
              type="submit" 
              className={styles["send-btn"]} 
              disabled={loading || !input.trim()} 
              aria-label="Send message"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 2L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Chat; 