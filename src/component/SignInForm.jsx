import { Mail, Lock, Eye, EyeOff } from "lucide-react";

const SignInForm = ({
  formData,
  errors,
  showPassword,
  onChange,
  onTogglePassword,
  onSubmit,
  isLoading,
}) => {
  return (
    <form onSubmit={onSubmit} className="space-y-6">
      {/* Email */}
      <div className="space-y-2">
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

      <div className="flex items-center justify-between text-sm">
        <label className="flex items-center">
          <input
            type="checkbox"
            className="w-4 h-4 text-emerald-600 border-slate-300 rounded focus:ring-emerald-500"
          />
          <span className="ml-2 text-slate-600">Remember me</span>
        </label>
        <button
          type="button"
          className="text-emerald-600 hover:text-emerald-700 font-medium"
        >
          Forgot password?
        </button>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-3 rounded-lg text-white bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50"
      >
        {isLoading ? "Signing in..." : "Sign in"}
      </button>

      <div className="mt-6 text-center">
        <p className="text-sm text-slate-600">
          Don't have an account?{" "}
          <a
            href="/register"
            className="font-medium text-emerald-600 hover:text-emerald-500"
          >
            Create an account
          </a>
        </p>
      </div>
    </form>
  );
};
export default SignInForm;
