// src/components/auth/AvatarUpload.jsx
import { Camera, User } from "lucide-react";

const AvatarUpload = ({ previewUrl, onFileChange, error }) => {
  return (
    <div className="flex flex-col items-center mt-6">
      <div className="relative group cursor-pointer">
        <div
          className={`w-24 h-24 rounded-full border-4 border-white shadow-md overflow-hidden bg-slate-100 flex items-center justify-center ${
            error ? "ring-2 ring-red-400" : ""
          }`}
        >
          {previewUrl ? (
            <img
              src={previewUrl}
              alt="Preview"
              className="w-full h-full object-cover"
            />
          ) : (
            <User className="w-10 h-10 text-slate-400" />
          )}
        </div>

        <label className="absolute bottom-0 right-0 bg-emerald-500 text-white p-2 rounded-full shadow-lg cursor-pointer hover:bg-emerald-600 transition">
          <Camera className="w-4 h-4" />
          <input
            type="file"
            className="hidden"
            accept="image/*"
            onChange={onFileChange}
          />
        </label>
      </div>

      {error && <p className="text-red-500 text-xs mt-2">{error}</p>}
    </div>
  );
};

export default AvatarUpload;
