import { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";

function Home() {
  const [posts, setPosts] = useState([]);

  // ✅ DELETE FUNCTION (ADD HERE 👇)
  const deletePost = async (id) => {
    try {
      await API.delete(`/posts/${id}`);
      alert("Deleted");

      // Better than reload (explained below)
      setPosts(posts.filter(post => post._id !== id));

    } catch (err) {
      console.log(err);
    }
  };

  // Fetch posts
  useEffect(() => {
    API.get("/posts")
      .then(res => setPosts(res.data));
  }, []);

  return (
    <div>
      <h2>All Posts</h2>

      <Link to="/create">Create Post</Link>

      {posts.map(post => (
        <div key={post._id}>
          <h3>{post.title}</h3>
          <p>{post.content}</p>

          {/* ✅ CALL FUNCTION HERE */}
          <button onClick={() => deletePost(post._id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Home;