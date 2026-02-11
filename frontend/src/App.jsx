import { useState } from "react";
import axios from "axios";

const API_BASE = "https://your-backend-url.onrender.com";

function App() {
  const [question, setQuestion] = useState("");
  const [interviewId, setInterviewId] = useState(null);

  const startInterview = async () => {
    const res = await axios.post(`${API_BASE}/api/interview/start`, {
      userId: "demoUser",
      domain: "mern",
      difficulty: "easy"
    });
    setInterviewId(res.data.interviewId);
    setQuestion(res.data.question.question);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>AI Interview Platform</h1>
      {!question && <button onClick={startInterview}>Start Interview</button>}
      {question && <h3>{question}</h3>}
    </div>
  );
}

export default App;
