import React from "react";

export default function AnswerCard({ a, onVote }) {
  return (
    <div className="card mb-2">
      <div className="card-body d-flex">
        <div className="me-3 text-center" style={{width:64}}>
          <div className="h5 mb-0">{a.votes ?? 0}</div>
          <small className="text-muted">votes</small>
          <div className="mt-2">
            <button className="btn btn-link btn-sm text-success" onClick={() => onVote(1)}>▲</button>
            <button className="btn btn-link btn-sm text-danger" onClick={() => onVote(-1)}>▼</button>
          </div>
        </div>
        <div>
          <div>{a.body}</div>
          <div className="small text-muted mt-2">by {a.user?.username || "user"}</div>
        </div>
      </div>
    </div>
  );
}
