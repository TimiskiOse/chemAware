// src/components/auth/SignUpForm.jsx
import { User, Mail, Lock, Eye, EyeOff } from "lucide-react";

const SignUpForm = ({
  formData,
  errors,
  showPassword,
  onChange,
  onTogglePassword,
  onSubmit,
  isLoading,
}) => {
  return (
    <form
      onSubmit={onSubmit}
      className="space-y-5 bg-white rounded-xl p-4 shadow-sm"
    >
      {/* Full Name */}
      <div className="space-y-1">
        <label className="text-sm font-medium">Full Name</label>
        <div className="relative">
          <User
            className={`absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 ${
              errors.name ? "text-red-400" : "text-slate-400"
            }`}
          />
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={onChange}
            className={`block w-full pl-10 pr-3 py-2.5 border rounded-lg ${
              errors.name ? "border-red-300 bg-red-50" : "border-slate-300"
            }`}
            placeholder="John Doe"
          />
        </div>
        {errors.name && <p className="text-red-500 text-xs">{errors.name}</p>}
      </div>

      {/* Email */}
      <div className="space-y-1">
        <label className="text-sm font-medium">Email Address</label>
        <div className="relative">
          <Mail
            className={`absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 ${
              errors.email ? "text-red-400" : "text-slate-400"
            }`}
          />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={onChange}
            className={`block w-full pl-10 pr-3 py-2.5 border rounded-lg ${
              errors.email ? "border-red-300 bg-red-50" : "border-slate-300"
            }`}
            placeholder="name@example.com"
          />
        </div>
        {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}
      </div>

      {/* Password */}
      <div className="space-y-1">
        <label className="text-sm font-medium">Password</label>
        <div className="relative">
          <Lock
            className={`absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 ${
              errors.password ? "text-red-400" : "text-slate-400"
            }`}
          />

          <input
            type={showPassword ? "text" : "password"}
            name="password"
            value={formData.password}
            onChange={onChange}
            className={`block w-full pl-10 pr-10 py-2.5 border rounded-lg ${
              errors.password ? "border-red-300 bg-red-50" : "border-slate-300"
            }`}
            placeholder="••••••••"
          />

          <button
            type="button"
            onClick={onTogglePassword}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
          >
            {showPassword ? <EyeOff /> : <Eye />}
          </button>
        </div>
        {errors.password && (
          <p className="text-red-500 text-xs">{errors.password}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-3 rounded-lg text-white bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50"
      >
        {isLoading ? "Creating Account..." : "Create Account"}
      </button>

      <div className="mt-6 text-center">
        <p className="text-sm text-slate-600">
          Already have an account?{" "}
          <a
            href="/signin"
            className="font-medium text-emerald-600 hover:text-emerald-500"
          >
            Sign in instead
          </a>
        </p>
      </div>
    </form>
  );
};

export default SignUpForm;
