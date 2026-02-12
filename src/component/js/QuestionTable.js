import React, { useEffect, useState } from "react";
import "../css/QuestionTable.css";

const QuestionTable = () => {
  const [questions, setQuestions] = useState([]);
  const [selectedQuestions, setSelectedQuestions] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const questionsPerPage = 10;

  // Fetch questions from backend
  useEffect(() => {
    fetch("http://localhost:8081/api/questions")
      .then((res) => res.json())
      .then((data) => setQuestions(data))
      .catch((err) => console.error("Error fetching questions:", err));
  }, []);

  // Select / Deselect questions
  const handleSelect = (question) => {
    const exists = selectedQuestions.find((q) => q.id === question.id);
    if (exists) {
      setSelectedQuestions(selectedQuestions.filter((q) => q.id !== question.id));
    } else {
      setSelectedQuestions([...selectedQuestions, question]);
    }
  };

  // Add selected questions to paper
  const addToQuestionPaper = () => {
    console.log("Selected Questions:", selectedQuestions);
    alert(`${selectedQuestions.length} questions added to paper ✅`);
  };

  // Delete question (frontend + backend)
  const handleDelete = (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this question?");
    if (!confirmed) return;

    fetch(`http://localhost:8081/api/questions/${id}`, {
      method: "DELETE",
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to delete");
        // Remove from frontend state
        setQuestions(questions.filter((q) => q.id !== id));
        setSelectedQuestions(selectedQuestions.filter((q) => q.id !== id));
        alert("Question deleted successfully ✅");
      })
      .catch((err) => console.error("Delete error:", err));
  };

  // Pagination calculations
  const indexOfLast = currentPage * questionsPerPage;
  const indexOfFirst = indexOfLast - questionsPerPage;
  const currentQuestions = questions.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(questions.length / questionsPerPage);

  const goToPage = (page) => {
    if (page < 1) page = 1;
    if (page > totalPages) page = totalPages;
    setCurrentPage(page);
  };

  return (
    <div className="table-page">
      <div className="table-card">
        <h2>📚 Question Bank</h2>

        <table className="question-table">
          <thead>
            <tr>
              <th>Select</th>
              <th>ID</th>
              <th>Question</th>
              <th>Options</th>
              <th>Correct Answer</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {currentQuestions.map((q) => (
              <tr key={q.id}>
                <td>
                  <input
                    type="checkbox"
                    checked={selectedQuestions.some((item) => item.id === q.id)}
                    onChange={() => handleSelect(q)}
                  />
                </td>
                <td>{q.id}</td>
                <td>{q.questionText}</td>
                <td>
                  <div className="options-container">
                    {q.options.map((opt, idx) => (
                      <span key={idx} className="option-badge">{opt}</span>
                    ))}
                  </div>
                </td>
                <td className="correct-answer">{q.correctAnswer}</td>
                <td>
                  <button className="delete-btn" onClick={() => handleDelete(q.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="pagination">
          <button onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1}>Prev</button>
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i + 1}
              className={currentPage === i + 1 ? "active" : ""}
              onClick={() => goToPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}
          <button onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages}>Next</button>
        </div>

        <button
          className="add-btn"
          disabled={selectedQuestions.length === 0}
          onClick={addToQuestionPaper}
        >
          Add to Question Paper
        </button>
      </div>
    </div>
  );
};

export default QuestionTable;
