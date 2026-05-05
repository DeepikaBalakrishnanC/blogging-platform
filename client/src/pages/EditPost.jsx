import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";

function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    content: ""
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");

    API.get(`/posts/${id}`)
      .then((res) => {
        setForm({
          title: res.data.title || "",
          content: res.data.content || ""
        });
      })
      .catch(() => setError("Could not load this post."))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      await API.put(`/posts/${id}`, form);
      navigate(`/post/${id}`);
    } catch (err) {
      setError(err.response?.data || "Could not update this post.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="notice">Loading post...</p>;

  return (
    <section className="editor-page">
      <div className="editor-header">
        <div>
          <p className="eyebrow">Revision</p>
          <h1>Edit post</h1>
          <p className="muted">Update the title or content, then save your changes.</p>
        </div>
      </div>

      <div className="editor-layout">
        <form className="editor-form" onSubmit={handleSubmit}>
          <label>
            Title
            <input
              value={form.title}
              required
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Title"
            />
          </label>

          <label>
            Content
            <textarea
              value={form.content}
              required
              rows="12"
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              placeholder="Content"
            />
          </label>

          {error && <p className="notice error">{error}</p>}

          <div className="form-actions">
            <button className="secondary-button" type="button" onClick={() => navigate(`/post/${id}`)}>
              Cancel
            </button>
            <button className="button" type="submit" disabled={saving}>
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>

        <aside className="preview-card">
          <p className="eyebrow">Preview</p>
          <h2>{form.title || "Untitled post"}</h2>
          <p>{form.content || "Your edited post preview will appear here."}</p>
        </aside>
      </div>
    </section>
  );
}

export default EditPost;
