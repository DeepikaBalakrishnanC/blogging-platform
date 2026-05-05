import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function Register() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await API.post("/auth/register", form);
      const res = await API.post("/auth/login", {
        email: form.email,
        password: form.password
      });
      localStorage.setItem("token", res.data.token);
      navigate("/");
    } catch (err) {
      setError(err.response?.data || "Registration failed. Try another email address.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-page">
      <div className="auth-panel">
        <div className="auth-copy">
          <p className="eyebrow">Start writing</p>
          <h1>Create your account</h1>
          <p className="muted">Set up your byline and step into a clean publishing workspace.</p>
        </div>

        <form className="form-card" onSubmit={handleSubmit}>
          <label>
            Username
            <input
              placeholder="deepika"
              value={form.username}
              required
              onChange={(e) => setForm({ ...form, username: e.target.value })}
            />
          </label>

          <label>
            Email
            <input
              type="email"
              placeholder="you@example.com"
              value={form.email}
              required
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </label>

          <label>
            Password
            <input
              type="password"
              placeholder="At least 6 characters"
              value={form.password}
              minLength="6"
              required
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </label>

          {error && <p className="notice error">{error}</p>}

          <button className="button" type="submit" disabled={loading}>
            {loading ? "Creating account..." : "Register"}
          </button>
        </form>

        <p className="auth-footer">
          Already registered? <Link to="/login">Login</Link>
        </p>
      </div>

      <aside className="auth-art" aria-label="Publishing preview">
        <p className="eyebrow">Publishing flow</p>
        <h2>From rough draft to readable post.</h2>
        <div className="mini-post">
          <span />
          <strong>Fresh account</strong>
          <p>Create, edit, search, and manage posts from a focused dashboard.</p>
        </div>
      </aside>
    </section>
  );
}

export default Register;
