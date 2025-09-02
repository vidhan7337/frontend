import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username || !email || !password) return toast.info("Fill all fields");

    const success = await register(username, email, password);
    if (success) {
      toast.success("Account created");
      navigate("/");
    } else {
      toast.error("Registration failed");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-3">
      <h2>Register</h2>
      <input className="form-control mb-2" placeholder="Username"
        value={username} onChange={(e) => setUsername(e.target.value)} />
      <input className="form-control mb-2" type="email" placeholder="Email"
        value={email} onChange={(e) => setEmail(e.target.value)} />
      <input className="form-control mb-2" type="password" placeholder="Password"
        value={password} onChange={(e) => setPassword(e.target.value)} />
      <button className="btn btn-primary w-100" type="submit">Register</button>
    </form>
  );
}
