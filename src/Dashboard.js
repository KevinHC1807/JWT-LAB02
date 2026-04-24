import { useState, useEffect } from "react";
import "./styles.css";

function Dashboard() {
  const [message, setMessage] = useState("");
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);
  const [notify, setNotify] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch("http://localhost:4000/dashboard", {
      headers: {
        Authorization: "Bearer " + token
      }
    })
      .then(res => res.json())
      .then(data => setMessage(data.message));
  }, []);

  const addComment = () => {
    if (!comment.trim()) return;
    // VULNERABLE A XSS (intencional)
    setComments([...comments, comment]);
  };

  return (
    <div className="page-center">
      {notify && (
        <div className="notification">
          <span>Bienvenido — <strong>Kevin Ivan Hernandez Castro</strong></span>
          <button className="notify-close" onClick={() => setNotify(false)}>✕</button>
        </div>
      )}

      <div className="card wide">
        <h2 className="card-title">{message || "Dashboard"}</h2>

        <div className="comment-box">
          <input
            className="input"
            placeholder="Escribe un comentario"
            onChange={e => setComment(e.target.value)}
          />
          <button className="btn" onClick={addComment}>Agregar</button>
        </div>

        <div className="comments-list">
          {comments.map((c, i) => (
            <p key={i} className="comment-item" dangerouslySetInnerHTML={{ __html: c }} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
