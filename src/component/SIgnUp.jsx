// src/components/auth/SignUp.jsx
import { useState } from "react";
import AvatarUpload from "../utils/AvatarUpload";
import SignUpForm from "../component/SignUpForm";
import { validate } from "../utils/validator";
import { signUpUser } from "../auth/auth";
import { useNavigate } from "react-router-dom";

const SignUp = ({ onAuthSuccess }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    avatar: null,
  });

  const [previewUrl, setPreviewUrl] = useState(null);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleUpload = (e) => {
    const file = e.target.files[0];
    setFormData((prev) => ({ ...prev, avatar: file }));
    setPreviewUrl(URL.createObjectURL(file));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const validation = validate(formData);

    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setIsLoading(true);

    try {
      const result = await signUpUser(formData, navigate);
      if (result.success) {
        onAuthSuccess(result.user);
        navigate("/home");  
      } 
    } catch (err) {
      setErrors({ supabase: err.message });
    }

    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-slate-50 p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl">
        <div className="bg-linear-to-r from-emerald-600 to-teal-600 p-8 text-center rounded-t-2xl">
          <h2 className="text-3xl font-bold text-white">Create Account</h2>
          <p className="text-emerald-100">Join the ChemAware community</p>
        </div>

        <AvatarUpload
          previewUrl={previewUrl}
          onFileChange={handleUpload}
          error={errors.avatar}
        />

        <div className="px-8 pb-8 mt-6">
          <SignUpForm
            formData={formData}
            errors={errors}
            showPassword={showPassword}
            onChange={handleChange}
            onTogglePassword={() => setShowPassword(!showPassword)}
            onSubmit={onSubmit}
            isLoading={isLoading}
          />
        </div>

         
      </div>
    </div>
  );
};

export default SignUp;
