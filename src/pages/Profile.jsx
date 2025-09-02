import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api";
import QuestionCard from "../components/QuestionCard";

export default function Profile() {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await api.get(`/users/${id}`);
        setProfile(data);
      } catch (err) { console.error(err); alert("Failed to load profile"); }
    };
    if (id) fetch();
  }, [id]);

  if (!profile) return <div className="text-center text-muted">Loading...</div>;

  return (
    <div>
      <div className="card card-pretty mb-3">
        <div className="card-body">
          <h4>{profile.user.username}</h4>
          <div className="small text-muted">Reputation: <strong>{profile.user.reputation}</strong></div>
          <div className="small text-muted">{profile.user.email}</div>
        </div>
      </div>

      <div className="mb-3">
        <h5>Questions</h5>
        {profile.questions.length === 0 ? <div className="text-muted">No questions yet.</div> : profile.questions.map(q => <QuestionCard key={q._id} q={q} />)}
      </div>

      <div>
        <h5>Answers</h5>
        {profile.answers.length === 0 ? <div className="text-muted">No answers yet.</div> :
          profile.answers.map(a => (
            <div key={a._id} className="card mb-2">
              <div className="card-body">
                <div>{a.body}</div>
                <div className="small text-muted">on <Link to={`/questions/${a.question}`}>question</Link></div>
              </div>
            </div>
          ))
        }
      </div>
    </div>
  );
}
