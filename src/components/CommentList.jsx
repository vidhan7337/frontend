import React from "react";

export default function CommentList({ comments }) {
  if (!comments || comments.length === 0) return null;
  return (
    <div className="mt-3">
      <h6>Comments</h6>
      <ul className="list-unstyled">
        {comments.map(c => (
          <li key={c._id} className="mb-2">
            <div className="small">{c.body}</div>
            <div className="small text-muted">— {c.user?.username || "user"}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
