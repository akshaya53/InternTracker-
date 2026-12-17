import { useState } from "react";

function Login({ onLoginSuccess, onRegisterClick }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");

    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await response.json();
      console.log("LOGIN RESPONSE:", data);
console.log("LOGGED IN USER:", data.user);

      if (!response.ok) {
        throw new Error(
          data.message || "Invalid email or password"
        );
      }

      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );

      onLoginSuccess(data.user);
    } catch (error) {
      console.error(error);
      setError(error.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        <div className="auth-logo">🎓</div>

        <h2>Welcome back!</h2>

        <p className="auth-subtitle">
          Login to your account and continue tracking your career journey.
        </p>

        <form
          className="auth-form"
          onSubmit={handleLogin}
        >
          <label className="auth-label">
            Email address
          </label>

          <input
            className="auth-input"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label className="auth-label">
            Password
          </label>

          <input
            className="auth-input"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && (
            <div
              style={{
                marginTop: "15px",
                padding: "12px",
                background: "#fff0f1",
                color: "#dc2626",
                borderRadius: "8px",
                fontSize: "13px",
              }}
            >
              {error}
            </div>
          )}

          <button
            className="auth-submit"
            type="submit"
            disabled={loading}
          >
            {loading ? "Logging in..." : "🔑 Login"}
          </button>
        </form>

        <div className="auth-switch">
          Don't have an account?{" "}

          <span
            className="auth-link"
            onClick={onRegisterClick}
          >
            Create Account
          </span>
        </div>

      </div>
    </div>
  );
}

export default Login;