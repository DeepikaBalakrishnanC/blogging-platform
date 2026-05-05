import { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";

function Home() {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  // 🔥 Fetch posts (with search + pagination)
  useEffect(() => {
    API.get(`/posts?page=${page}&search=${search}`)
      .then(res => setPosts(res.data))
      .catch(err => console.log(err));
  }, [page, search]);

  // 🔥 Delete post
  const deletePost = async (id) => {
    try {
      await API.delete(`/posts/${id}`);
      alert("Deleted");

      // Update UI without reload
      setPosts(posts.filter(post => post._id !== id));
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <h2>All Posts</h2>

      {/* 🔍 Search */}
      <input
        placeholder="Search posts..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <br /><br />

      {/* ➕ Create */}
      <Link to="/create">
        <button>Create Post</button>
      </Link>

      <hr />

      {/* 📄 Posts List */}
      {posts.map(post => (
        <div key={post._id} style={{ marginBottom: "20px" }}>
          <h3>{post.title}</h3>
          <p>{post.content}</p>
          <small>By {post.author?.username}</small>

          <br />

          {/* ✏️ Edit */}
          <Link to={`/edit/${post._id}`}>
            <button>Edit</button>
          </Link>

          {/* 🗑️ Delete */}
          <button onClick={() => deletePost(post._id)}>
            Delete
          </button>

          <hr />
        </div>
      ))}

      {/* 📄 Pagination */}
      <button disabled={page === 1} onClick={() => setPage(page - 1)}>
        Prev
      </button>

      <button onClick={() => setPage(page + 1)}>
        Next
      </button>
    </div>
  );
}

export default Home;