import React, { useEffect, useState } from "react";
import api from "../api";
import { Link } from "react-router-dom";

export default function TopUsers() {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await api.get("/users?limit=10");
        setUsers(data || []);
      } catch (err) { console.error(err); }
    };
    fetch();
  }, []);

  return (
    <div className="card card-pretty">
      <div className="card-body">
        <h4>Top Users</h4>
        <ul className="list-unstyled">
          {users.map(u => (
            <li key={u._id} className="d-flex justify-content-between align-items-center py-2 border-bottom">
              <Link to={`/profile/${u._id}`}>{u.username}</Link>
              <span className="small text-muted">{u.reputation}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
