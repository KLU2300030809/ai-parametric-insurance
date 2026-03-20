import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [formData, setFormData] = useState({
    name: "",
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

    const existingUser = JSON.parse(localStorage.getItem("user"));

    if (existingUser) {
      alert("⚠️ Account already exists. Please login.");
      navigate("/login");
      return;
    }

    // VALIDATION
    if (formData.name.length < 3) {
      alert("Username must be at least 3 characters");
      return;
    }

    if (!formData.email.includes("@")) {
      alert("Enter valid email");
      return;
    }

    if (formData.password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    localStorage.setItem("user", JSON.stringify(formData));

    alert("✅ Account created successfully!");
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-cyan-50">
      <form
        onSubmit={handleSubmit}
        className="sm:w-[350px] w-full text-center border border-teal-200 rounded-2xl px-8 bg-white shadow-lg"
      >
        <h1 className="text-teal-700 text-3xl mt-10 font-medium">Sign up</h1>

        <p className="text-gray-700 text-sm mt-2">
          Please create an account to continue
        </p>

        {/* NAME */}
        <div className="flex items-center mt-6 w-full bg-white border border-teal-300 h-12 rounded-full overflow-hidden pl-6 gap-2">
          <input
            type="text"
            name="name"
            placeholder="Name"
            className="border-none outline-none w-full"
            onChange={handleChange}
            required
          />
        </div>

        {/* EMAIL */}
        <div className="flex items-center w-full mt-4 bg-white border border-teal-300 h-12 rounded-full overflow-hidden pl-6 gap-2">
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
          Sign up
        </button>

        <p className="text-gray-700 text-sm mt-3 mb-11">
          Already have an account?{" "}
          <Link to="/login" className="text-teal-600 hover:underline">
            click here
          </Link>
        </p>
      </form>
    </div>
  );
}