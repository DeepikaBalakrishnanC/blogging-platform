import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function Home() {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const token = localStorage.getItem("token");
  const featuredPost = posts[0];

  useEffect(() => {
    setLoading(true);
    setError("");

    API.get(`/posts?page=${page}&search=${encodeURIComponent(search)}`)
      .then((res) => setPosts(res.data))
      .catch(() => setError("Could not load posts. Check that the API server is running."))
      .finally(() => setLoading(false));
  }, [page, search]);

  const deletePost = async (id) => {
    const shouldDelete = window.confirm("Delete this post permanently?");
    if (!shouldDelete) return;

    try {
      await API.delete(`/posts/${id}`);
      setPosts((currentPosts) => currentPosts.filter((post) => post._id !== id));
    } catch (err) {
      setError(err.response?.data || "Delete failed. You can only delete your own posts.");
    }
  };

  const getReadingTime = (content = "") => {
    const words = content.trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.ceil(words / 180));
  };

  const getExcerpt = (content = "") => {
    if (content.length <= 190) return content;
    return `${content.slice(0, 190).trim()}...`;
  };

  return (
    <section className="page-stack">
      <div className="hero-panel">
        <div>
          <p className="eyebrow">Team publishing</p>
          <h1>Posts that are ready to read</h1>
          <p className="muted">
            A calm writing space for drafting, publishing, and managing short articles.
          </p>
          <div className="hero-actions">
            {token ? (
              <Link className="button" to="/create">
                Write a Post
              </Link>
            ) : (
              <Link className="button" to="/login">
                Login to Write
              </Link>
            )}
            <a className="secondary-button" href="#posts">
              Browse Posts
            </a>
          </div>
        </div>

        <div className="hero-card" aria-label="Publishing summary">
          <span className="hero-kicker">Library</span>
          <strong>{posts.length}</strong>
          <span>posts on this page</span>
          <div className="hero-divider" />
          <p>{featuredPost ? featuredPost.title : "Your next story starts with a clean page."}</p>
        </div>
      </div>

      <div className="toolbar">
        <input
          aria-label="Search posts"
          placeholder="Search posts"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />
        <span className="status-pill">Page {page}</span>
      </div>

      {error && <p className="notice error">{error}</p>}
      {loading && <p className="notice">Loading the latest posts...</p>}

      {!loading && posts.length === 0 && (
        <div className="empty-state">
          <h2>No posts yet</h2>
          <p>Create the first post or try a different search.</p>
          {token ? <Link className="button" to="/create">Create Post</Link> : <Link className="button" to="/login">Login</Link>}
        </div>
      )}

      <div className="post-list" id="posts">
        {posts.map((post) => (
          <article className="post-card" key={post._id}>
            <div className="post-index" aria-hidden="true">
              {post.title?.slice(0, 1).toUpperCase() || "P"}
            </div>
            <div>
              <p className="post-meta">
                {post.author?.username || "Unknown author"}
                {post.createdAt ? ` · ${new Date(post.createdAt).toLocaleDateString()}` : ""}
                {` · ${getReadingTime(post.content)} min read`}
              </p>
              <Link className="post-title" to={`/post/${post._id}`}>
                {post.title}
              </Link>
              <p className="post-excerpt">{getExcerpt(post.content)}</p>
            </div>

            {token && (
              <div className="card-actions">
                <Link className="secondary-button" to={`/edit/${post._id}`}>
                  Edit
                </Link>
                <button className="danger-button" type="button" onClick={() => deletePost(post._id)}>
                  Delete
                </button>
              </div>
            )}
          </article>
        ))}
      </div>

      <div className="pagination">
        <button className="secondary-button" type="button" disabled={page === 1} onClick={() => setPage(page - 1)}>
          Previous
        </button>
        <button className="secondary-button" type="button" disabled={posts.length < 5} onClick={() => setPage(page + 1)}>
          Next
        </button>
      </div>
    </section>
  );
}

export default Home;
