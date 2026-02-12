import React, { useEffect, useRef, useState } from "react";
import "../css/SecureQuestionPaper.css";
import { useNavigate } from "react-router-dom";
const SecureQuestionPaper = ({ userEmail }) => {
  /* ================= QUESTIONS ================= */
  const [questions, setQuestions] = useState([]);

  /* ================= EXAM ================= */
  const [started, setStarted] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [time, setTime] = useState(600); // 10 minutes
  const [tabSwitchCount, setTabSwitchCount] = useState(0);

  const videoRef = useRef(null);
  const mediaStreamRef = useRef(null);
  const navigate = useNavigate();

  /* ================= SHUFFLE (ONCE) ================= */
  const shuffleArray = (arr) => [...arr].sort(() => Math.random() - 0.5);

  /* ================= FETCH QUESTIONS ================= */
  useEffect(() => {
    fetch("http://localhost:8081/api/questions")
      .then((res) => res.json())
      .then((data) => {
        const shuffledQuestions = shuffleArray(data || []);
        setQuestions(shuffledQuestions);
      })
      .catch((err) => console.error("Failed to load questions", err));
  }, []);

  /* ================= TIMER ================= */
  useEffect(() => {
    if (!started) return;

    const timer = setInterval(() => {
      setTime((t) => (t > 0 ? t - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [started]);

  useEffect(() => {
    if (started && time === 0) {
      alert("⏰ Time up! Exam auto-submitted.");
      handleSubmit();
    }
  }, [time, started]);

  /* ================= CAMERA ================= */
  useEffect(() => {
    if (!started) return;

    navigator.mediaDevices
      .getUserMedia({ video: true, audio: true })
      .then((stream) => {
        videoRef.current.srcObject = stream;
        mediaStreamRef.current = stream;
      })
      .catch(() => alert("Camera/Mic permission denied"));

    return () => stopMedia();
  }, [started]);

  /* ================= TAB SWITCH ================= */
  useEffect(() => {
    if (!started) return;

    const handleVisibility = () => {
      if (document.hidden) {
        if (tabSwitchCount === 0) {
          alert("⚠️ Warning: Do not switch tabs again!");
          setTabSwitchCount(1);
        } else {
          alert("⚠️ Exam auto-submitted!");
          handleSubmit();
        }
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibility);
  }, [tabSwitchCount, started]);

  /* ================= HELPERS ================= */
  const stopMedia = () => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((t) => t.stop());
      mediaStreamRef.current = null;
    }
    if (document.fullscreenElement) document.exitFullscreen();
  };

  const startExam = () => {
    document.documentElement.requestFullscreen();
    setStarted(true);
  };

  const handleOption = (opt) => {
    setAnswers({ ...answers, [currentQ]: opt });
  };

  /* ================= SUBMIT ================= */
  const handleSubmit = () => {
    stopMedia();
    alert("Exam Submitted Successfully!");

    setStarted(false);
    setAnswers({});
    setCurrentQ(0);
    setTime(600);
    setTabSwitchCount(0);
  navigate("/", { replace: true });
  };

  const formatTime = () => {
    const m = Math.floor(time / 60);
    const s = time % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  /* ================= LOADING ================= */
  if (questions.length === 0) {
    return <h2 style={{ textAlign: "center" }}>Loading Questions...</h2>;
  }

  /* ================= START PAGE ================= */
  if (!started) {
    return (
      <div className="start-screen">
        <div className="start-card">
          <h2>Online Examination</h2>
          <ul>
            <li>Full-screen mandatory</li>
            <li>Camera & microphone required</li>
            <li>Tab switch: Warning → Auto submit</li>
            <li>Time: 10 Minutes</li>
          </ul>
          <button className="start-btn" onClick={startExam}>
            Start Test
          </button>
        </div>
      </div>
    );
  }

  /* ================= EXAM PAGE ================= */
  return (
    <div className="exam-container">
      {/* WATERMARK */}
      <div className="watermark">
        {Array.from({ length: 60 }).map((_, i) => (
          <span key={i}>{userEmail}</span>
        ))}
      </div>

      <div className="exam-header">
        <h2>Online Examination</h2>
        <div className="right-box">
          <span className="timer">⏱ {formatTime()}</span>
          <video ref={videoRef} autoPlay muted className="camera-feed" />
        </div>
      </div>

      <div className="div1">
        {/* QUESTION STATUS */}
        <div className="status-bar">
          {questions.map((_, idx) => (
            <span
              key={idx}
              className={`status 
                ${idx === currentQ ? "current" : ""} 
                ${answers[idx] ? "answered" : ""}`}
            >
              {idx + 1}
            </span>
          ))}
        </div>

        {/* QUESTION */}
        <div className="question-box">
          <h3>
            Q{currentQ + 1}.{" "}
            {questions[currentQ]?.questionText ||
             questions[currentQ]?.question ||
             questions[currentQ]?.qname ||
             "Question not available"}
          </h3>

          <div className="options-container">
            {questions[currentQ]?.options?.map((opt, i) => (
              <label
                key={i}
                className={`option ${answers[currentQ] === opt ? "selected" : ""}`}
              >
                <input
                  type="radio"
                  name={`q-${currentQ}`}
                  checked={answers[currentQ] === opt}
                  onChange={() => handleOption(opt)}
                />
                {opt}
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* NAVIGATION */}
      <div className="nav-btns">
        <button
          disabled={currentQ === 0}
          onClick={() => setCurrentQ(currentQ - 1)}
        >
          Previous
        </button>

        {currentQ < questions.length - 1 ? (
          <button
            disabled={!answers[currentQ]}
            onClick={() => setCurrentQ(currentQ + 1)}
          >
            Next
          </button>
        ) : (
          <button
            disabled={!answers[currentQ]}
            className="submit-btn"
            onClick={handleSubmit}
          >
            Submit Test
          </button>
        )}
      </div>
    </div>
  );
};

export default SecureQuestionPaper;
