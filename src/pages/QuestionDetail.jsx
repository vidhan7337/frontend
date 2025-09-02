import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api";
import { AuthContext } from "../context/AuthContext";
import AnswerCard from "../components/AnswerCard";
import CommentList from "../components/CommentList";

export default function QuestionDetail() {
  const { id } = useParams();
  const { user } = useContext(AuthContext);

  const [detail, setDetail] = useState(null);
  const [answerBody, setAnswerBody] = useState("");
  const [commentBody, setCommentBody] = useState("");
  const [loading, setLoading] = useState(false);

  const fetch = async () => {
    try {
      const { data } = await api.get(`/questions/${id}`);
      setDetail(data);
    } catch (err) {
      console.error(err);
      alert("Failed to load question");
    }
  };

  useEffect(() => { fetch(); }, [id]);

  const voteQuestion = async (val) => {
    if (!user) { alert("Login required"); return; }
    try {
      await api.post(`/questions/${id}/vote`, { value: val });
      fetch();
    } catch (err) { alert(err.response?.data?.message || "Vote failed"); }
  };

  const postAnswer = async () => {
    if (!user) { alert("Login required"); return; }
    if (!answerBody.trim()) return;
    setLoading(true);
    try {
      await api.post(`/questions/${id}/answers`, { body: answerBody });
      setAnswerBody("");
      await fetch();
    } catch (err) { alert(err.response?.data?.message || "Post answer failed"); } finally { setLoading(false); }
  };

  const voteAnswer = async (answerId, val) => {
    if (!user) { alert("Login required"); return; }
    try {
      await api.post(`/answers/${answerId}/vote`, { value: val });
      fetch();
    } catch (err) { alert(err.response?.data?.message || "Vote failed"); }
  };

  const addComment = async () => {
    if (!user) { alert("Login required"); return; }
    if (!commentBody.trim()) return;
    try {
      await api.post(`/comments/Question/${id}`, { body: commentBody });
      setCommentBody("");
      fetch();
    } catch (err) { alert(err.response?.data?.message || "Comment failed"); }
  };

  if (!detail) return <div className="text-center text-muted">Loading...</div>;

  const { question, answers, comments } = detail;

  return (
    <div>
      <div className="card card-pretty mb-3">
        {detail && (
                  <div className="card-body d-flex">
          <div className="vote-box me-3 text-center">
            <div className="h4 mb-0">{question?.votes ?? 0}</div>
            <small className="text-muted">votes</small>
            <div className="mt-2">
              <button className="btn btn-sm btn-outline-success btn-small mb-1" onClick={() => voteQuestion(1)}>▲ Up</button>
              <button className="btn btn-sm btn-outline-danger btn-small" onClick={() => voteQuestion(-1)}>▼ Down</button>
            </div>
          </div>
          <div className="flex-grow-1">
            <h3>{question?.title}</h3>
            <p className="text-muted">{question.body}</p>
            <div className="mb-2">
              {(question.tags || []).map(t => <span key={t} className="badge bg-secondary me-1">{t}</span>)}
            </div>
            <div className="small text-muted mb-2">Asked by {question.user?.username}</div>

            <CommentList comments={comments} />

            <div className="mt-3">
              <textarea className="form-control mb-2" placeholder="Add a comment" value={commentBody} onChange={e=>setCommentBody(e.target.value)} />
              <button className="btn btn-sm btn-primary" onClick={addComment}>Add Comment</button>
            </div>
          </div>
        </div>
        )}
      </div>

      <div className="mb-3">
        <h5>Answers ({answers.length})</h5>
        {answers.map(a => <AnswerCard key={a._id} a={a} onVote={(val) => voteAnswer(a._id, val)} />)}
      </div>

      <div className="card card-pretty">
        <div className="card-body">
          <h5>Your Answer</h5>
          <textarea className="form-control mb-2" rows="6" value={answerBody} onChange={e=>setAnswerBody(e.target.value)} />
          <button className="btn btn-primary" disabled={loading} onClick={postAnswer}>{loading ? "Posting..." : "Post Answer"}</button>
        </div>
      </div>
    </div>
  );
}
