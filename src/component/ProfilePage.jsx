import { Link } from "react-router-dom";
import { Camera, FileText, Heart, Settings, User } from "lucide-react";

const ProfilePage = ({ user }) => {
  // Calculate how many posts user has written
  //const userPosts = posts.filter((p) => p.author_id === user.$id);
  //const postCount = userPosts.length;

  return (
    <div className="min-h-screen bg-slate-50 pb-10">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 py-6 flex items-center gap-4">
          {user.avatar ? (
            <img
              src={user.avatar}
              alt="Avatar"
              className="w-20 h-20 rounded-full border-2 border-emerald-300 object-cover"
            />
          ) : (
            <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold text-3xl border-2 border-emerald-300">
              {user.name?.charAt(0) || user.email?.charAt(0)}
            </div>
          )}

          <div>
            <h1 className="text-2xl font-bold text-slate-800">{user.name}</h1>
            <p className="text-slate-500">{user.email}</p>

            <Link
              to="/edit-profile"
              className="inline-flex items-center gap-2 mt-3 text-sm text-emerald-600 hover:underline font-medium"
            >
              <Camera className="w-4 h-4" />
              Edit Profile
            </Link>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-4xl mx-auto px-4 mt-6 grid grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 text-center">
          <FileText className="w-6 h-6 mx-auto text-emerald-600 mb-2" />
          
          <p className="text-slate-500 text-sm">Posts</p>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 text-center">
          <Heart className="w-6 h-6 mx-auto text-pink-500 mb-2" />
          <h2 className="font-bold text-slate-800">124</h2>
          <p className="text-slate-500 text-sm">Likes</p>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 text-center">
          <User className="w-6 h-6 mx-auto text-blue-600 mb-2" />
          <h2 className="font-bold text-slate-800">Joined</h2>
          <p className="text-slate-500 text-sm">
            {user.$createdAt}
          </p>
        </div>
      </div>

      {/* About */}
      <div className="max-w-4xl mx-auto px-4 mt-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="font-semibold text-lg text-slate-800 mb-2">
            About {user.name}
          </h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            This is a short bio section where the user can describe themselves.
            You can make this editable later.
          </p>
        </div>
      </div>

      {/* Quick Links */}
      <div className="max-w-4xl mx-auto px-4 mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Link
          to="/home"
          className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition flex items-center gap-4"
        >
          <FileText className="w-6 h-6 text-emerald-600" />
          <span className="font-medium text-slate-800">My Posts</span>
        </Link>

        <Link
          to="/home"
          className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition flex items-center gap-4"
        >
          <Heart className="w-6 h-6 text-pink-500" />
          <span className="font-medium text-slate-800">Favorites</span>
        </Link>

        <Link
          to="/home"
          className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition flex items-center gap-4"
        >
          <Settings className="w-6 h-6 text-slate-700" />
          <span className="font-medium text-slate-800">Settings</span>
        </Link>
      </div>
    </div>
  );
};

export default ProfilePage;
