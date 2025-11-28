import { Leaf, LogOut, User, CheckCircle } from "lucide-react";

const Dashboard = ({ user, onLogout }) => (
  <div className="min-h-screen bg-slate-50">
    <nav className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="bg-emerald-100 p-2 rounded-lg mr-2">
              <Leaf className="h-6 w-6 text-emerald-600" />
            </div>
            <span className="text-xl font-bold text-slate-800 tracking-tight">ChemAware</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-200">
              {user.avatar ? (
                <img src={user.avatar} alt="Profile" className="w-8 h-8 rounded-full object-cover border border-emerald-200" />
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

    <main className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="bg-linear-to-br from-emerald-600 to-teal-700 rounded-2xl shadow-lg p-8 text-white relative overflow-hidden mb-8">
        <div className="relative z-10">
          <h1 className="text-3xl font-bold mb-2">Hello, {user.name}! 👋</h1>
          <p className="text-emerald-100 text-lg max-w-2xl">
            Welcome to your ChemAware dashboard. You are now part of a community dedicated to a safer, sustainable future.
          </p>
        </div>
        <Leaf className="absolute -bottom-10 -right-10 w-64 h-64 text-white/10 rotate-12" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                <User className="w-5 h-5 text-emerald-500" /> Profile Details
            </h3>
            <div className="space-y-4">
                <div className="flex flex-col items-center p-4 bg-slate-50 rounded-lg border border-slate-100">
                     {user.avatar ? (
                        <img src={user.avatar} alt="Large Profile" className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md mb-3" />
                     ) : (
                        <div className="w-24 h-24 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold text-3xl mb-3">
                           {user.name?.charAt(0)}
                        </div>
                     )}
                     <span className="font-bold text-slate-800 text-lg">{user.name}</span>
                     <span className="text-slate-500 text-sm">{user.email}</span>
                </div>
                <div className="border-t border-slate-100 pt-4">
                    <p className="text-xs text-slate-400 uppercase font-bold tracking-wider mb-1">Account ID</p>
                    <p className="text-xs font-mono bg-slate-100 p-2 rounded text-slate-600 break-all">{user.id}</p>
                </div>
            </div>
        </div>

        <div className="md:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex items-center justify-center min-h-[300px]">
             <div className="text-center">
                <div className="bg-emerald-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-emerald-500" />
                </div>
                <h3 className="text-lg font-medium text-slate-900">You are all set!</h3>
                <p className="text-slate-500 mt-2 max-w-sm mx-auto">
                    Your authentication flow is complete. This area is ready for your MVP features like Hazard Reporting or Map Visualization.
                </p>
             </div>
        </div>
      </div>
    </main>
  </div>
);

export default Dashboard;