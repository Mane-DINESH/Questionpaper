import React, { useState } from "react";
import "../css/AddQuestion.css";

const AddQuestion = () => {
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [correctIndex, setCorrectIndex] = useState("");

  const handleOptionChange = (index, value) => {
    const updatedOptions = [...options];
    updatedOptions[index] = value;
    setOptions(updatedOptions);
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  if (correctIndex === "") {
    alert("Please select correct answer");
    return;
  }

  const data = {
    questionText: question,
    options,
    correctAnswer: options[correctIndex],
  };

  try {
    const res = await fetch("http://localhost:8081/api/questions/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await res.text();
    alert(result);

    setQuestion("");
    setOptions(["", "", "", ""]);
    setCorrectIndex("");
  } catch (err) {
    console.error(err);
    alert("Failed to add question ❌");
  }
};


  return (
    <div className="add-question-page">
      <form className="question-form" onSubmit={handleSubmit}>
        <h2>Add Question</h2>

        {/* Question */}
        <div className="form-control">
          <label>Question</label>
          <textarea
            placeholder="Enter question here..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            required
          />
        </div>

        {/* Options */}
        <div className="form-control">
          <label>Options</label>

          {options.map((opt, index) => (
            <div
              className={`option-box ${
                correctIndex === index ? "selected" : ""
              }`}
              key={index}
            >
              <input
                type="radio"
                name="correctOption"
                value={index}
                checked={correctIndex === index}
                onChange={() => setCorrectIndex(index)}
              />

              <span className="option-letter">
                {String.fromCharCode(65 + index)}
              </span>

              <input
                type="text"
                placeholder={`Option ${index + 1}`}
                value={opt}
                onChange={(e) =>
                  handleOptionChange(index, e.target.value)
                }
                required
              />
            </div>
          ))}
        </div>

        <button type="submit" className="submit-btn">
          Add Question
        </button>
      </form>
    </div>
  );
};

export default AddQuestion;
