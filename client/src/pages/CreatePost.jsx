import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function CreatePost() {
  const [form, setForm] = useState({
    title: "",
    content: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await API.post("/posts", form);
      navigate("/");
    } catch (err) {
      setError(err.response?.data || "Could not create post.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="editor-page">
      <div className="editor-header">
        <div>
          <p className="eyebrow">New article</p>
          <h1>Create post</h1>
          <p className="muted">Write a clear title and a concise article body.</p>
        </div>
      </div>

      <div className="editor-layout">
        <form className="editor-form" onSubmit={handleSubmit}>
          <label>
            Title
            <input
              placeholder="What is this post about?"
              value={form.title}
              required
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </label>

          <label>
            Content
            <textarea
              placeholder="Write the post content..."
              value={form.content}
              required
              rows="12"
              onChange={(e) => setForm({ ...form, content: e.target.value })}
            />
          </label>

          {error && <p className="notice error">{error}</p>}

          <div className="form-actions">
            <button className="secondary-button" type="button" onClick={() => navigate("/")}>
              Cancel
            </button>
            <button className="button" type="submit" disabled={loading}>
              {loading ? "Publishing..." : "Publish Post"}
            </button>
          </div>
        </form>

        <aside className="preview-card">
          <p className="eyebrow">Preview</p>
          <h2>{form.title || "Untitled post"}</h2>
          <p>{form.content || "Your post preview will appear here as you write."}</p>
        </aside>
      </div>
    </section>
  );
}

export default CreatePost;
