import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import { AuthContext } from "../context/AuthContext";

export default function NewQuestion() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [tags, setTags] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    console.log(user);
    if (!user) { alert("Login required"); return; }
    try {
      const tagList = tags.split(",").map(t => t.trim()).filter(Boolean);
      const { data } = await api.post("/questions", { title, body, tags: tagList });
      navigate(`/questions/${data._id}`);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create question");
    }
  };

  return (
    <div className="card card-pretty mx-auto" style={{maxWidth:860}}>
      <div className="card-body">
        <h4>Ask a Question</h4>
        <form onSubmit={submit}>
          <div className="mb-2"><input className="form-control" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} /></div>
          <div className="mb-2"><textarea className="form-control" rows="8" placeholder="Describe your question" value={body} onChange={e=>setBody(e.target.value)} /></div>
          <div className="mb-3"><input className="form-control" placeholder="Tags (comma separated)" value={tags} onChange={e=>setTags(e.target.value)} /></div>
          <button className="btn btn-primary">Post Question</button>
        </form>
      </div>
    </div>
  );
}
