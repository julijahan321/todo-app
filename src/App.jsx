import { useState } from "react";
import Login from "./components/Login";
import Todo from "./components/Todo";

export default function App() {
  const [isLogin, setIsLogin] = useState(false);
 
  return isLogin ? (
    <Todo onLogout={() => setIsLogin(false)} /> 
  ) : (
    <Login onLogin={() => setIsLogin(true)} />
  );
}
