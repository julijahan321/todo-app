import { useState } from "react";
import Title from "./Title";
import InputField from "./InputField";
import Button from "./Button";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (username === "admin" && password === "1234") {
      onLogin();
    } else {
      setError("❌ Wrong password");
    }
  };

  return (
    <div className="center">
      <Title text="TODO APP" />

      <InputField
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}   
      />

      

      <InputField
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      {error && <p className="error">{error}</p>}

      <Button text="Login" onClick={handleLogin} />
    </div>
  );
}
