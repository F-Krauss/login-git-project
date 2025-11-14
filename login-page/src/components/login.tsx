// src/components/login.tsx
import React, { useState } from "react";

type LoginPageProps = {
  onLoginSuccess: () => void;
};

const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState(
   import.meta.env.VITE_PLACEHOLDER_USERNAME || ""
  );
  
  const [password, setPassword] = useState(
    import.meta.env.VITE_PLACEHOLDER_PASSWORD || ""
  );

  const loginButtonText =
    import.meta.env.VITE_LOGIN_BUTTON_TEXT || "Login";
  const welcomeMessage =
    import.meta.env.VITE_WELCOME_MESSAGE || "Login Page";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const envUser = import.meta.env.VITE_PLACEHOLDER_USERNAME;
    const envPass = import.meta.env.VITE_PLACEHOLDER_PASSWORD;

    if (username === envUser && password === envPass) {
      onLoginSuccess();
    } else {
      alert("Invalid username or password");
    }
  };

  return (
    <div className="login-page">
      <h1>{welcomeMessage}</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            name="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder={import.meta.env.VITE_PLACEHOLDER_USERNAME}
          />
        </div>

        <div>
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={import.meta.env.VITE_PLACEHOLDER_PASSWORD}
          />
        </div>

        <button type="submit">{loginButtonText}</button>
      </form>
    </div>
  );
};

export default LoginPage;
