import { useEffect, useState } from "react";
import "./Login.css";

function Login({ onLoginResult }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loadingCredentials, setLoadingCredentials] = useState(true);
  const [credentialsError, setCredentialsError] = useState("");

  useEffect(() => {
    const fetchCredentials = async () => {
      try {
        const response = await fetch(
          "https://dummyjson.com/users/filter?key=username&value=emilys"
        );
        const data = await response.json();
        const apiUser = data?.users?.[0];

        if (!apiUser?.username || !apiUser?.password) {
          throw new Error("Username or password missing from API response");
        }

        setUsername(apiUser.username);
        setPassword(apiUser.password);
      } catch (error) {
        console.error("Credentials fetch error:", error);
        setCredentialsError("Unable to fetch username/password from API.");
      } finally {
        setLoadingCredentials(false);
      }
    };

    fetchCredentials();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("https://dummyjson.com/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
          expiresInMins: 30,
        }),
      });

      if (response.ok) {
        onLoginResult(true);
      } else {
        onLoginResult(false);
      }
    } catch (error) {
      console.error("Login API error:", error);
      onLoginResult(false);
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2 className="login-title">Login</h2>

        {loadingCredentials && (
          <p className="login-status">Fetching username and password from API...</p>
        )}
        {credentialsError && <p className="login-error">{credentialsError}</p>}

        <input
          className="login-input"
          name="username"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          className="login-input"
          name="password"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          className="login-button"
          type="submit"
          disabled={loadingCredentials || !!credentialsError}
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;
