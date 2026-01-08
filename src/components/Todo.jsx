import { useEffect, useState } from "react";
import Title from "./Title";
import Button from "./Button";
import TodoItem from "./TodoItem";

export default function Todo({ onLogout }) {
  const [users, setUsers] = useState([]);
  const [completed, setCompleted] = useState([]);

  useEffect(() => {
    fetch("https://mocki.io/v1/b104cc2e-1b38-4f5f-b3ba-1148c6af2958")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  const handleCheck = (user) => {
    setCompleted([...completed, user]);
    setUsers(users.filter((u) => u.id !== user.id));
  };

  return (
    <div className="center">
      <Title text="TODO APP" />

      <div className="todo-list">
        {users.map((user) => (
          <TodoItem key={user.id} user={user} onCheck={handleCheck} />
        ))}
      </div>

      <div className="completed-list">
        {completed.map((user, index) => (
          <div key={user.id} className="item done">
            {index + 1}. {user.name}
          </div>
        ))}
      </div>

      <Button text="Logout" onClick={onLogout} />
    </div>
  );
}
