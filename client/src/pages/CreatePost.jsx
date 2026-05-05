import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function CreatePost() {
  const [form, setForm] = useState({
    title: "",
    content: ""
  });
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!localStorage.getItem("token")) {
      setError("Please log in before creating a post.");
      navigate("/login");
      return;
    }

    try {
      await API.post("/posts", form);

      alert("Post created");
      navigate("/");
    } catch (err) {
      setError(err.response?.data || "Could not create post");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Title"
        value={form.title}
        required
        onChange={e => setForm({...form, title: e.target.value})}
      />

      <textarea
        placeholder="Content"
        value={form.content}
        required
        onChange={e => setForm({...form, content: e.target.value})}
      />

      {error && <p>{error}</p>}

      <button>Create Post</button>
    </form>
  );
}

export default CreatePost;
