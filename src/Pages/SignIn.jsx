import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Leaf } from "lucide-react";
import SignInForm from "../component/SignInForm";
import { validateSignIn } from "../utils/validator";
import { signInUser } from "../auth/auth";
import Footer from "../component/Footer";

const SignIn = ({ onAuthSuccess }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const validation = validateSignIn(formData);

    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setIsLoading(true);

    try {
      const result = await signInUser(formData, navigate);
      if (result.success) {
        onAuthSuccess(result.user);
        navigate("/home");
      }
    } catch (err) {
      setErrors({ appwrite: err.message });
    }

    setIsLoading(false);
  };
  return (
    <>
      <div className="min-h-screen flex justify-center items-center bg-slate-50 p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl">
          <div className="bg-linear-to-r from-emerald-600 to-teal-600 p-8 text-center rounded-t-2xl">
            <div className="mx-auto bg-white/20 w-16 h-16 rounded-full flex items-center justify-center backdrop-blur-sm mb-4">
              <Leaf className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-white">Welcome Back</h2>
            <p className="text-emerald-100">Sign in to ChemAware</p>
          </div>

          <div className="px-8 pb-8 mt-6">
            <SignInForm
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
      <Footer />
    </>
  );
};

export default SignIn;
