import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      alert("⚠️ Please register first");
      navigate("/register");
      return;
    }

    if (user.email === formData.email && user.password === formData.password) {
      localStorage.setItem("loggedIn", "true");
      alert("✅ Login Successful");
      navigate("/");
    } else {
      alert("❌ Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-cyan-50">
      <form
        onSubmit={handleSubmit}
        className="sm:w-[350px] w-full text-center border border-teal-200 rounded-2xl px-8 bg-white shadow-lg"
      >
        <h1 className="text-teal-700 text-3xl mt-10 font-medium">Login</h1>

        <p className="text-gray-700 text-sm mt-2">
          Please sign in to continue
        </p>

        {/* EMAIL */}
        <div className="flex items-center w-full mt-6 bg-white border border-teal-300 h-12 rounded-full overflow-hidden pl-6 gap-2">
          <input
            type="email"
            name="email"
            placeholder="Email id"
            className="border-none outline-none w-full"
            onChange={handleChange}
            required
          />
        </div>

        {/* PASSWORD */}
        <div className="flex items-center mt-4 w-full bg-white border border-teal-300 h-12 rounded-full overflow-hidden pl-6 gap-2">
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="border-none outline-none w-full"
            onChange={handleChange}
            required
          />
        </div>

        <div className="mt-4 text-left text-teal-500">
          <button type="button" className="text-sm hover:underline">
            Forget password?
          </button>
        </div>

        <button className="mt-2 w-full h-11 rounded-full text-white bg-teal-600 hover:bg-teal-700 transition">
          Login
        </button>

        <p className="text-gray-700 text-sm mt-3 mb-11">
          Don't have an account?{" "}
          <Link to="/register" className="text-teal-600 hover:underline">
            click here
          </Link>
        </p>
      </form>
    </div>
  );
}