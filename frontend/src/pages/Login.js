import React, { useContext, useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import SummaryApi from "../common";
import { toast } from "react-toastify";
import Context from "../context";
import { FiUser } from "react-icons/fi";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [data, setData] = useState({
    email: "",
    password: "",
  });
  const navigate = useNavigate();
  const { fetchUserDetails } = useContext(Context);

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setData((preve) => ({ ...preve, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const dataResponse = await fetch(SummaryApi.signIn.url, {
      method: SummaryApi.signIn.method,
      credentials: "include",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(data),
    });
    const dataApi = await dataResponse.json();

    if (dataApi.success) {
      toast.success(dataApi.message);
      navigate("/");
      fetchUserDetails();
    }

    if (dataApi.error) {
      toast.error(dataApi.message);
    }
  };

  return (
    <section
      id="login"
      className="min-h-screen bg-green-50 flex items-center justify-center p-6"
    >
      <div className="bg-white p-10 max-w-md w-full rounded-xl shadow-md border border-green-200">
        <div className="w-24 h-24 mx-auto mb-8 flex items-center justify-center bg-green-100 text-green-500 text-7xl rounded-full">
          <FiUser />
        </div>

        <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
          <div>
            <label className="block text-green-700 font-semibold mb-2">
              Email:
            </label>
            <input
              type="email"
              name="email"
              value={data.email}
              onChange={handleOnChange}
              required
              placeholder="Enter your email"
              className="w-full p-3 rounded border border-green-300 focus:border-green-500 outline-none bg-green-50"
            />
          </div>

          <div>
            <label className="block text-green-700 font-semibold mb-2">
              Password:
            </label>
            <div className="flex items-center border border-green-300 rounded bg-green-50 focus-within:border-green-500">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={data.password}
                onChange={handleOnChange}
                required
                placeholder="Enter your password"
                className="flex-grow p-3 outline-none bg-green-50 rounded-l"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="px-4 text-green-700 hover:text-green-900 transition"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="
              bg-gradient-to-r from-green-500 to-green-700
              hover:from-green-600 hover:to-green-800
              text-white font-semibold py-3 px-6
              rounded-full shadow-lg
              transition-transform transform
              hover:scale-105 hover:shadow-xl
              focus:outline-none focus:ring-4 focus:ring-green-300
              mx-auto max-w-[250px] w-full
              select-none
            "
          >
            Login
          </button>
        </form>

        <p className="text-center text-green-700 mt-8">
          Don't have an account?{" "}
          <Link
            to={"/sign-up"}
            className="text-green-900 font-semibold hover:underline"
          >
            Sign up
          </Link>
        </p>
      </div>
    </section>
  );
};

export default Login;
