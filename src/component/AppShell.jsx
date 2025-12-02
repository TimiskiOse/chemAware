import { useState } from "react";
import { Home, User, PlusSquare } from "lucide-react";
import FeedScreen from "./FeedScreen";
import CreatePostScreen from "./CreatePost";
import Dashboard from "./Dashboard";
export const AppShell = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState("feed"); // 'feed' | 'create' | 'profile'

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Main Content Area */}
      <main className="pb-20">
        {activeTab === "feed" && <FeedScreen user={user} onLogout={onLogout} />}
        {activeTab === "create" && (
          <CreatePostScreen
            user={user}
            onSuccess={() => setActiveTab("feed")}
            onLogout={onLogout}
          />
        )}
        {activeTab === "profile" && (
          <Dashboard user={user} onLogout={onLogout} />
        )}
      </main>

      {/* Bottom Navigation Bar (Mobile Style) */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 z-20">
        <div className="max-w-md mx-auto flex justify-around p-2">
          <button
            onClick={() => setActiveTab("feed")}
            className={`p-3 rounded-xl flex flex-col items-center gap-1 transition-colors ${
              activeTab === "feed"
                ? "text-emerald-600 bg-emerald-50"
                : "text-slate-400 hover:text-slate-600"
            }`}
          >
            <Home className="w-6 h-6" />
            <span className="text-[10px] font-bold">Feed</span>
          </button>

          <button
            onClick={() => setActiveTab("create")}
            className={`p-3 rounded-xl flex flex-col items-center gap-1 transition-colors ${
              activeTab === "create"
                ? "text-emerald-600 bg-emerald-50"
                : "text-slate-400 hover:text-slate-600"
            }`}
          >
            <PlusSquare className="w-6 h-6" />
            <span className="text-[10px] font-bold">Post</span>
          </button>

          <button
            onClick={() => setActiveTab("profile")}
            className={`p-3 rounded-xl flex flex-col items-center gap-1 transition-colors ${
              activeTab === "profile"
                ? "text-emerald-600 bg-emerald-50"
                : "text-slate-400 hover:text-slate-600"
            }`}
          >
            <User className="w-6 h-6" />
            <span className="text-[10px] font-bold">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
};
