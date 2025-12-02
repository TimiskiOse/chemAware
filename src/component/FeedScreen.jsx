import { useState, useEffect } from "react";
import { Leaf, LogOut } from "lucide-react";
import { databases, DATABASE_ID, POSTS_COLLECTION_ID } from "../utils/appwrite";
import { Query } from "appwrite";
import PostCard from "./PostCard";

const FeedScreen = ({ user, onLogout }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const getPosts = async () => {
    try {
      const response = await databases.listDocuments(
        DATABASE_ID,
        POSTS_COLLECTION_ID,
        [Query.orderDesc("$createdAt")]
      );
      return response.documents;
    } catch (error) {
      console.error(error);
      return [];
    }
  };

  useEffect(() => {
    const loadPosts = async () => {
      const data = await getPosts();
      setPosts(data);
      setLoading(false);
    };
    loadPosts();
  }, []);

  if (loading)
    return (
      <div className="p-8 text-center text-slate-500">Loading feed...</div>
    );

  return (
    <>
      <nav className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="bg-emerald-100 p-2 rounded-lg mr-2">
                <Leaf className="h-6 w-6 text-emerald-600" />
              </div>
              <span className="text-xl font-bold text-slate-800 tracking-tight">
                ChemAware
              </span>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-200">
                {user.avatar ? (
                  <img
                    src={user.avatar}
                    alt="Profile"
                    className="w-8 h-8 rounded-full object-cover border border-emerald-200"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold text-sm">
                    {user.name?.charAt(0) || user.email?.charAt(0)}
                  </div>
                )}
                <span className="text-sm text-slate-700 font-medium hidden sm:block">
                  {user.name}
                </span>
              </div>
              <button
                onClick={onLogout}
                className="p-2 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                title="Sign Out"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-xl mx-auto p-4 pb-20">
        <h1 className="text-2xl font-bold text-slate-800 mb-6">
          Community Feed
        </h1>
        {posts.length === 0 ? (
          <div className="text-center py-10 bg-white rounded-xl border border-slate-200 border-dashed">
            <p className="text-slate-500">
              No posts yet. Start the conversation!
            </p>
          </div>
        ) : (
          posts.map((post) => (
            <PostCard key={post.$id} post={post} user={user} />
          ))
        )}
      </div>
    </>
  );
};

export default FeedScreen;
