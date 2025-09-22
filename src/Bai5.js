import React, { useState } from "react";

function Bai5() {
  const quizData = [
    {
      id: 1,
      question: "ReactJS dùng để làm gì?",
      options: ["Mobile App", "Web UI", "Hệ điều hành", "Cơ sở dữ liệu"],
      answer: "Web UI",
    },
    {
      id: 2,
      question: "State trong ReactJS dùng để làm gì?",
      options: [
        "Lưu trữ dữ liệu tạm thời của component",
        "Định nghĩa styles",
        "Gọi API",
        "Tạo router",
      ],
      answer: "Lưu trữ dữ liệu tạm thời của component",
    },
    {
      id: 3,
      question: "Props trong ReactJS dùng để?",
      options: [
        "Truyền dữ liệu từ component cha sang con",
        "Lưu dữ liệu local",
        "Tạo biến toàn cục",
        "Quản lý route",
      ],
      answer: "Truyền dữ liệu từ component cha sang con",
    },
  ];

  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  const handleAnswer = (questionId, option) => {
    setAnswers((prev) => ({ ...prev, [questionId]: option }));

    // Nếu đúng, tăng điểm
    const question = quizData.find((q) => q.id === questionId);
    if (option === question.answer) {
      setScore((prev) => (prev === null ? 1 : prev + 1));
    } else if (score === null) {
      setScore(0);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Quiz App</h1>
      {quizData.map((q) => (
        <div
          key={q.id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "5px",
            maxWidth: "500px",
          }}
        >
          <p>
            <strong>{q.question}</strong>
          </p>
          {q.options.map((opt) => (
            <button
              key={opt}
              onClick={() => handleAnswer(q.id, opt)}
              disabled={answers[q.id] !== undefined}
              style={{
                display: "block",
                margin: "5px 0",
              }}
            >
              {opt}
            </button>
          ))}
          {answers[q.id] && (
            <p>
              {answers[q.id] === q.answer ? "✅ Đúng" : "❌ Sai"} (Đáp án:{" "}
              {q.answer})
            </p>
          )}
        </div>
      ))}

      {Object.keys(answers).length === quizData.length && (
        <h2>
          Tổng số câu đúng: {score} / {quizData.length}
        </h2>
      )}
    </div>
  );
}

export default Bai5;
