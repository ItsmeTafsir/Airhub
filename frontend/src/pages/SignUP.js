import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import SummaryApi from "../common";
import imageTobase64 from "../helpers/imageTobase64";
import { FiUser } from "react-icons/fi";

const SignUP = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [data, setData] = useState({
    email: "",
    password: "",
    name: "",
    confirmPassword: "",
    profilePic: "",
  });

  const navigate = useNavigate();

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setData((preve) => ({ ...preve, [name]: value }));
  };

  const handleUploadPic = async (e) => {
    const file = e.target.files[0];
    const imagePic = await imageTobase64(file);
    setData((preve) => ({ ...preve, profilePic: imagePic }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (data.password === data.confirmPassword) {
      const dataResponse = await fetch(SummaryApi.signUP.url, {
        method: SummaryApi.signUP.method,
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      });
      const dataApi = await dataResponse.json();
      if (dataApi.success) {
        toast.success(dataApi.message);
        navigate("/login");
      }
      if (dataApi.error) {
        toast.error(dataApi.message);
      }
    } else {
      toast("Please check password and confirm password");
    }
  };

  return (
    <section
      id="signup"
      className="min-h-screen bg-green-50 flex items-center justify-center p-4"
    >
      <div className="bg-white p-8 max-w-md w-full rounded-xl shadow-md border border-green-200">
        <div className="w-24 h-24 mx-auto relative overflow-hidden rounded-full shadow-inner border-4 border-green-300 mb-6 flex items-center justify-center bg-green-100 text-green-500 text-6xl">
          {data.profilePic ? (
            <img
              src={data.profilePic}
              alt="Profile"
              className="object-cover w-full h-full rounded-full"
            />
          ) : (
            <FiUser />
          )}
          <label className="absolute bottom-0 w-full bg-green-100 text-green-700 text-center text-sm cursor-pointer py-1 hover:bg-green-200 transition">
            Upload Photo
            <input type="file" className="hidden" onChange={handleUploadPic} />
          </label>
        </div>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-green-700 font-semibold mb-1">
              Name:
            </label>
            <input
              type="text"
              name="name"
              value={data.name}
              onChange={handleOnChange}
              required
              placeholder="Enter your name"
              className="w-full p-2 rounded border border-green-300 focus:border-green-500 outline-none bg-green-50"
            />
          </div>

          <div>
            <label className="block text-green-700 font-semibold mb-1">
              Email:
            </label>
            <input
              type="email"
              name="email"
              value={data.email}
              onChange={handleOnChange}
              required
              placeholder="Enter your email"
              className="w-full p-2 rounded border border-green-300 focus:border-green-500 outline-none bg-green-50"
            />
          </div>

          <div>
            <label className="block text-green-700 font-semibold mb-1">
              Password:
            </label>
            <div className="flex items-center border border-green-300 rounded bg-green-50 focus-within:border-green-500">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={data.password}
                onChange={handleOnChange}
                required
                placeholder="Enter password"
                className="flex-grow p-2 outline-none bg-green-50 rounded-l"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="px-3 text-green-700 hover:text-green-900 transition"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-green-700 font-semibold mb-1">
              Confirm Password:
            </label>
            <div className="flex items-center border border-green-300 rounded bg-green-50 focus-within:border-green-500">
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                value={data.confirmPassword}
                onChange={handleOnChange}
                required
                placeholder="Confirm password"
                className="flex-grow p-2 outline-none bg-green-50 rounded-l"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="px-3 text-green-700 hover:text-green-900 transition"
                aria-label="Toggle confirm password visibility"
              >
                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-full transition-transform hover:scale-105 shadow-md mt-4"
          >
            Sign Up
          </button>
        </form>

        <p className="text-center text-green-700 mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-green-900 font-semibold hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </section>
  );
};

export default SignUP;
