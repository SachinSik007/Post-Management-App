import { useEffect, useState } from "react";
import api from "./api";

function App() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchPosts = async () => {
    try {
      setLoading(true);

      const response = await api.get("/posts/");

      setPosts(response.data);
      setError("");
    } catch {
      setError("Failed to fetch posts");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const createPost = async (e) => {
    e.preventDefault();

    if (!title.trim() || !body.trim()) {
      alert("All fields are required");
      return;
    }

    try {
      await api.post("/posts/", {
        title,
        body,
      });

      setTitle("");
      setBody("");

      fetchPosts();
    } catch {
      setError("Failed to create post");
    }
  };

  const deletePost = async (id) => {
    try {
      await api.delete(`/posts/${id}/`);

      setPosts(posts.filter((post) => post.id !== id));
    } catch {
      setError("Delete failed");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-white mt-4 text-lg">Loading posts...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-white">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-white/5 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Post Management App
          </h1>

          <span className="text-gray-300">
            Total Posts:{" "}
            <span className="font-bold text-cyan-400">
              {posts.length}
            </span>
          </span>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto p-6">
        {/* Error Message */}
        {error && (
          <div className="mb-6 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-red-300">
            {error}
          </div>
        )}

        {/* Create Post Form */}
        <div className="backdrop-blur-2xl bg-white/10 border border-white/20 rounded-3xl p-8 shadow-2xl mb-10">
          <h2 className="text-2xl font-bold mb-6">
            ✨ Create New Post
          </h2>

          <form onSubmit={createPost} className="space-y-4">
            <input
              type="text"
              placeholder="Enter post title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="
                w-full
                rounded-xl
                border
                border-white/20
                bg-white/10
                px-4
                py-3
                outline-none
                placeholder:text-gray-400
                focus:border-cyan-400
                focus:ring-2
                focus:ring-cyan-400/30
                transition
              "
            />

            <textarea
              rows="5"
              placeholder="What's on your mind?"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              className="
                w-full
                rounded-xl
                border
                border-white/20
                bg-white/10
                px-4
                py-3
                outline-none
                resize-none
                placeholder:text-gray-400
                focus:border-purple-400
                focus:ring-2
                focus:ring-purple-400/30
                transition
              "
            />

            <button
              type="submit"
              className="
                px-8
                py-3
                rounded-xl
                bg-gradient-to-r
                from-cyan-500
                to-purple-600
                font-semibold
                shadow-lg
                hover:scale-105
                hover:shadow-cyan-500/30
                transition-all
                duration-300
              "
            >
              Create Post 
            </button>
          </form>
        </div>

        {/* Posts Section */}
        <div className="mb-6">
          <h2 className="text-3xl font-bold mb-2">Latest Posts</h2>
          <p className="text-gray-400">
            Share your thoughts with the community.
          </p>
        </div>

        {/* Posts Grid */}
        {posts.length === 0 ? (
          <div className="text-center py-20 backdrop-blur-xl bg-white/5 rounded-3xl border border-white/10">
            <h3 className="text-2xl font-semibold text-gray-300">
              No posts yet
            </h3>

            <p className="text-gray-500 mt-2">
              Create your first post above.
            </p>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <div
                key={post.id}
                className="
                  group
                  relative
                  overflow-hidden
                  rounded-3xl
                  border
                  border-white/20
                  bg-white/10
                  backdrop-blur-xl
                  p-6
                  shadow-xl
                  hover:-translate-y-2
                  hover:scale-[1.02]
                  hover:border-cyan-400/40
                  hover:shadow-cyan-500/20
                  transition-all
                  duration-300
                "
              >
                {/* Hover Glow */}
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition duration-300"></div>

                {/* Header */}
                <div className="relative z-10 flex items-center gap-4 mb-5">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center text-lg font-bold">
                    {post.title?.charAt(0)?.toUpperCase()}
                  </div>

                  <div>
                    <h3 className="font-bold text-xl line-clamp-1">
                      {post.title}
                    </h3>

                    <p className="text-sm text-gray-400">
                      Community Post
                    </p>
                  </div>
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <p className="text-gray-300 leading-relaxed mb-6">
                    {post.body}
                  </p>
                </div>

                {/* Footer */}
                <div className="relative z-10 flex justify-between items-center">
                  <span className="text-cyan-400 text-sm font-medium">
                    ✨ Published
                  </span>

                  <button
                    onClick={() => deletePost(post.id)}
                    className="
                      px-4
                      py-2
                      rounded-lg
                      bg-red-500/10
                      border
                      border-red-500/30
                      text-red-400
                      hover:bg-red-500
                      hover:text-white
                      transition-all
                      duration-300
                    "
                  >
                    Delete
                  </button>
                </div>

                {/* Decorative Blur Circle */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl"></div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;