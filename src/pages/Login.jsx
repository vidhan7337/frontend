import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) return toast.info("Enter email and password");

    const success = await login(email, password);
    if (success) {
      toast.success("Login successful");
      navigate("/");
    } else {
      toast.error("Invalid credentials");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-3">
      <h2>Login</h2>
      <input className="form-control mb-2" type="email" placeholder="Email"
        value={email} onChange={(e) => setEmail(e.target.value)} />
      <input className="form-control mb-2" type="password" placeholder="Password"
        value={password} onChange={(e) => setPassword(e.target.value)} />
      <button className="btn btn-primary w-100" type="submit">Login</button>
    </form>
  );
}
