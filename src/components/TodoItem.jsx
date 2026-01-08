export default function TodoItem({ user, onCheck }) {
  return (
    <div className="item">
      <input type="checkbox" onChange={() => onCheck(user)} />
      <span>{user.name}</span>
    </div>
  );
}
 