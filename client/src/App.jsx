import { useEffect, useState } from "react";

function App() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [user, setUser] = useState("");

  const API = "http://localhost:5000/posts";
const res = await fetch(`${import.meta.env.VITE_API_URL}/api/message`);
  // Fetch posts
  const fetchPosts = async () => {
    const res = await fetch(API);
    const data = await res.json();
    setPosts(data);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // Add post
  const addPost = async () => {
    await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ user, title, content }),
    });

    setTitle("");
    setContent("");
    setUser("");
    fetchPosts();
  };

  // Delete post
  const deletePost = async (id) => {
    await fetch(`${API}/${id}`, {
      method: "DELETE",
    });
    fetchPosts();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center" }}>Blog App</h1>

      {/* Form */}
      <div>
        <input
          placeholder="User"
          value={user}
          onChange={(e) => setUser(e.target.value)}
        />
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button onClick={addPost}>Add Post</button>
      </div>

      {/* Posts */}
      <div>
        {posts.map((post) => (
          <div key={post._id} style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
            <h3>{post.title}</h3>
            <p>{post.content}</p>
            <small>{post.user}</small>
            <br />
            <button onClick={() => deletePost(post._id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;