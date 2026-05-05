import { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";

function Home() {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  // 🔐 Check login
  const token = localStorage.getItem("token");

  // 🔥 Fetch posts (search + pagination)
  useEffect(() => {
    API.get(`/posts?page=${page}&search=${search}`)
      .then(res => setPosts(res.data))
      .catch(err => console.log(err));
  }, [page, search]);

  // 🗑️ Delete post
  const deletePost = async (id) => {
    try {
      await API.delete(`/posts/${id}`);
      alert("Deleted");

      // Update UI without reload
      setPosts(posts.filter(post => post._id !== id));
    } catch (err) {
      console.log(err);
      alert("Delete failed (check login)");
    }
  };

  // 🔓 Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };

  return (
    <div>
      <h2>All Posts</h2>

      {/* 🔐 Logout Button */}
      {token && (
        <button onClick={handleLogout}>Logout</button>
      )}

      {/* ➕ Create Post */}
      {token && (
        <Link to="/create">
          <button>Create Post</button>
        </Link>
      )}

      {/* 🔍 Search */}
      <input
        placeholder="Search posts..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1); // reset page when searching
        }}
      />

      {/* 📄 Posts */}
      {posts.map(post => (
        <div
          key={post._id}
          style={{
            border: "1px solid gray",
            margin: "10px",
            padding: "10px"
          }}
        >
          {/* 🔗 Click title → Post Details */}
          <Link to={`/post/${post._id}`}>
            <h3>{post.title}</h3>
          </Link>

          <p>{post.content}</p>
          <small>By {post.author?.username}</small>

          <br />

          {/* 🔐 Show only if logged in */}
          {token && (
            <>
              {/* ✏️ Edit */}
              <Link to={`/edit/${post._id}`}>
                <button>Edit</button>
              </Link>

              {/* 🗑️ Delete */}
              <button onClick={() => deletePost(post._id)}>
                Delete
              </button>
            </>
          )}
        </div>
      ))}

      {/* 📄 Pagination */}
      <div style={{ marginTop: "20px" }}>
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Prev
        </button>

        <span style={{ margin: "0 10px" }}>
          Page {page}
        </span>

        <button onClick={() => setPage(page + 1)}>
          Next
        </button>
      </div>
    </div>
  );
}

export default Home;