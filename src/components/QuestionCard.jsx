import React from "react";
import { Link } from "react-router-dom";

export default function QuestionCard({ q }) {
  return (
    <div className="card card-pretty mb-3">
      <div className="card-body d-flex">
        <div className="vote-box me-3 text-center">
          <div className="h4 mb-0">{q.votes ?? 0}</div>
          <small className="text-muted">votes</small>
        </div>
        <div className="flex-grow-1">
          <Link to={`/questions/${q._id}`} className="h5">{q.title}</Link>
          <p className="text-muted small mb-1">{q.body?.slice(0, 180)}{q.body?.length > 180 ? "..." : ""}</p>
          <div className="d-flex justify-content-between align-items-center">
            <div>
              {(q.tags || []).map(t => <span key={t} className="badge bg-light text-dark me-1 tag">{t}</span>)}
            </div>
            <div className="text-muted small">by {q.userId?.name || "user"}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
