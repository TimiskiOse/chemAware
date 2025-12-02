import { useState } from "react";
import { createPost } from "../auth/post";
import { Image as ImageIcon, Trash2, Leaf, LogOut } from "lucide-react";

const CreatePostScreen = ({ user, onSuccess, onLogout }) => {
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content && !image) return;

    setLoading(true);
    await createPost(user, content, image);
    setLoading(false);
    setContent("");
    setImage(null);
    setPreview(null);
    onSuccess(); // Switch back to feed
  };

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
      <div className="max-w-xl mx-auto p-4">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">
          Create New Post
        </h2>
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-xl shadow-sm border border-slate-200 p-6"
        >
          {/* User Header */}
          <div className="flex items-center gap-3 mb-4">
            {user.avatar ? (
              <img
                src={user.avatar}
                className="w-10 h-10 rounded-full object-cover"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold">
                {user.name.charAt(0)}
              </div>
            )}
            <span className="font-medium text-slate-900">{user.name}</span>
          </div>

          {/* Text Input */}
          <textarea
            className="w-full p-0 border-none resize-none focus:ring-0 text-lg placeholder-slate-400 mb-4"
            placeholder="What's happening in your community?"
            rows="3"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />

          {/* Image Preview */}
          {preview && (
            <div className="relative mb-4 rounded-lg overflow-hidden bg-slate-100">
              <img
                src={preview}
                alt="Upload preview"
                className="w-full h-auto max-h-80 object-cover"
              />
              <button
                type="button"
                onClick={() => {
                  setImage(null);
                  setPreview(null);
                }}
                className="absolute top-2 right-2 bg-black/50 text-white p-1 rounded-full hover:bg-black/70"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Footer Actions */}
          <div className="flex items-center justify-between border-t border-slate-100 pt-4">
            <label className="flex items-center gap-2 text-emerald-600 hover:text-emerald-700 cursor-pointer p-2 rounded-lg hover:bg-emerald-50 transition-colors">
              <ImageIcon className="w-5 h-5" />
              <span className="text-sm font-medium">Add Photo</span>
              <input
                type="file"
                className="hidden"
                accept="image/*"
                onChange={handleImageChange}
              />
            </label>

            <button
              disabled={loading || (!content && !image)}
              className="bg-emerald-600 text-white px-6 py-2 rounded-full font-medium hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? "Posting..." : "Post"}
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default CreatePostScreen;
