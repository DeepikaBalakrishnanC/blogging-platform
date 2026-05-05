import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import API from "../services/api";

function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const token = localStorage.getItem("token");

  useEffect(() => {
    setLoading(true);
    setError("");

    API.get(`/posts/${id}`)
      .then((res) => {
        if (!res.data) {
          setError("Post not found.");
          return;
        }
        setPost(res.data);
      })
      .catch(() => setError("Could not load this post."))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="notice">Loading post...</p>;
  if (error) return <p className="notice error">{error}</p>;

  return (
    <article className="detail-page">
      <Link className="back-link" to="/">
        Back to posts
      </Link>

      <p className="post-meta">
        {post.author?.username || "Unknown author"}
        {post.createdAt ? ` · ${new Date(post.createdAt).toLocaleDateString()}` : ""}
      </p>
      <h1>{post.title}</h1>
      <div className="detail-rule" />
      <div className="detail-content">
        {post.content}
      </div>

      {token && (
        <div className="form-actions">
          <Link className="button" to={`/edit/${post._id}`}>
            Edit Post
          </Link>
        </div>
      )}
    </article>
  );
}

export default PostDetail;
