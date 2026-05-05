import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function CreatePost() {
  const [form, setForm] = useState({
    title: "",
    content: ""
  });

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    await API.post("/posts", form);

    alert("Post created 🚀");
    navigate("/");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Title"
        onChange={e => setForm({...form, title: e.target.value})}
      />

      <textarea
        placeholder="Content"
        onChange={e => setForm({...form, content: e.target.value})}
      />

      <button>Create Post</button>
    </form>
  );
}

export default CreatePost;