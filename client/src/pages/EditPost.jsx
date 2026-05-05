import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";

function EditPost() {
  const { id } = useParams();        // get post id from URL
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    content: ""
  });

  // 🔥 Fetch existing post data
  useEffect(() => {
    API.get(`/posts/${id}`)
      .then(res => {
        setForm({
          title: res.data.title,
          content: res.data.content
        });
      })
      .catch(err => console.log(err));
  }, [id]);

  // 🔥 Update post
  const handleSubmit = async (e) => {
    e.preventDefault();

    await API.put(`/posts/${id}`, form);

    alert("Post updated ✏️");
    navigate("/");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Edit Post</h2>

      <input
        value={form.title}
        onChange={e => setForm({...form, title: e.target.value})}
        placeholder="Title"
      />

      <textarea
        value={form.content}
        onChange={e => setForm({...form, content: e.target.value})}
        placeholder="Content"
      />

      <button>Update</button>
    </form>
  );
}

export default EditPost;