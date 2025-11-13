// src/components/LoggedInPage.tsx
import React from "react";

type LoggedInPageProps = {
  onLogout: () => void;
};

const LoggedInPage: React.FC<LoggedInPageProps> = ({ onLogout }) => {
  const welcomeMessage =
    import.meta.env.VITE_WELCOME_MESSAGE || "Welcome!";

  return (
    <div>
      <h1>{welcomeMessage}</h1>
      <p>You are logged in and can see this protected page.</p>

      <button onClick={onLogout}>Log out</button>
    </div>
  );
};

export default LoggedInPage;
