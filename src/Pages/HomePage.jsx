import { useEffect, useState } from "react";
import axios from "axios";
import { useTasks } from "../context/TaskContext";

function HomePage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { tasks } = useTasks();

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/posts")
      .then((res) => {
        setPosts(res.data.slice(0, 5));
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading posts...</p>;
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;

  return (
    <div className="home-container">
      <h2>Welcome to Home Page</h2>

      <h2>My ToDo List:</h2>
      <ul>
        {tasks.length === 0 ? (
          <p>No tasks added yet.</p>
        ) : (
          tasks.map((t) => (
            <li key={t.id}>
              <strong>{t.title}</strong>
            </li>
          ))
        )}
      </ul>

      <h3>Alredy in the url Posts from JSONPlaceholder</h3>
      <ul>
        {posts.map((p) => (
          <li key={p.id}>
            <h4>{p.title}</h4>
            <p>{p.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default HomePage;
