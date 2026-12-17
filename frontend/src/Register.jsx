import { useState } from "react";

function Register({ onRegisterSuccess, onLoginClick }) {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {

    e.preventDefault();

    setError("");

    if (!name || !email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    try {

      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/auth/register",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            name,
            email,
            password
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Registration failed"
        );
      }

      alert("Account created successfully!");

      if (onRegisterSuccess) {
        onRegisterSuccess(data.user);
      }

    } catch (error) {

      console.error(error);

      setError(
        error.message || "Registration failed"
      );

    } finally {

      setLoading(false);

    }
  };

  return (

    <div className="auth-page">

      <div className="auth-card">

        {/* LOGO */}

        <div className="auth-logo">
          🎓
        </div>


        {/* TITLE */}

        <h2>
          Create your free account
        </h2>

        <p className="auth-subtitle">
          Start organizing your job search today.
          No credit card required.
        </p>


        {/* REGISTER FORM */}

        <form
          className="auth-form"
          onSubmit={handleRegister}
        >

          {/* NAME */}

          <label className="auth-label">
            Full name
          </label>

          <input
            className="auth-input"
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
          />


          {/* EMAIL */}

          <label className="auth-label">
            Email address
          </label>

          <input
            className="auth-input"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />


          {/* PASSWORD */}

          <label className="auth-label">
            Password
          </label>

          <input
            className="auth-input"
            type="password"
            placeholder="Create a password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

          <p
            style={{
              margin: "7px 0 0",
              color: "#647084",
              fontSize: "12px"
            }}
          >
            Password must be at least 6 characters long
          </p>


          {/* ERROR */}

          {error && (
            <div
              style={{
                marginTop: "15px",
                padding: "12px",
                background: "#fff0f1",
                color: "#dc2626",
                borderRadius: "8px",
                fontSize: "13px"
              }}
            >
              {error}
            </div>
          )}


          {/* REGISTER BUTTON */}

          <button
            className="auth-submit"
            type="submit"
            disabled={loading}
          >

            {loading
              ? "Creating account..."
              : "🚀  Get Started"
            }

          </button>

        </form>


        {/* LOGIN LINK */}

        <div className="auth-switch">

          Already have an account?{" "}

          <span
            className="auth-link"
            onClick={onLoginClick}
          >
            Sign in
          </span>

        </div>

      </div>

    </div>

  );
}

export default Register;