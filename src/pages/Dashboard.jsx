import React, { useEffect, useState } from "react";
import api from "../api";
import SearchBox from "../components/SearchBox";
import QuestionCard from "../components/QuestionCard";
// import dummyQuestions from "../dummyData";

export default function Dashboard() {
  const [questions, setQuestions] = useState([]);

  const fetchQuestions = async (q = "", tagFilter = "") => {
    try {
      let query = "";
      if (q) query += `?search=${encodeURIComponent(q)}`;
      if (!q && tagFilter) query += `?tag=${encodeURIComponent(tagFilter)}`;
      if (q && tagFilter) query += `&tag=${encodeURIComponent(tagFilter)}`;

      const { data } = await api.get(`/questions/recent?page=1&limit=10`);
      setQuestions(data.questions);
    } catch (err) {
      console.error("API failed, using dummy data:", err);
      // setQuestions(dummyQuestions); // fallback here
    }
  };

  useEffect(() => {
    fetchQuestions();
  }, []);

  return (
    <div>
      <div className="d-flex gap-3 mb-3">
        <div style={{ flex: 1 }}>
          <SearchBox />
        </div>
      </div>

      <div>
        {questions.length === 0 ? (
          <div className="text-center text-muted">No questions found</div>
        ) : (
          questions.map((q) => <QuestionCard key={q._id} q={q} />)
        )}
      </div>
    </div>
  );
}
