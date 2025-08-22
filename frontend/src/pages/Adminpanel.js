import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import { FaUserLarge } from "react-icons/fa6";
import { Link, Outlet, useNavigate } from "react-router-dom";
import ROLE from "../common/role";

const Adminpanel = () => {
  const user = useSelector((state) => state?.user?.user);
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.role !== ROLE.ADMIN) {
      navigate("/");
    }
  }, [user]);

  return (
    <div className="min-h-[calc(100vh-120px)] md:flex hidden bg-green-50">
      <aside className="bg-white min-h-full w-full max-w-64 shadow-lg rounded-r-lg border border-green-200 flex flex-col">
        <div className="h-90 flex flex-col justify-center items-center gap-3 border-b border-green-200 px-6 py-4">
          <div className="text-6xl relative flex justify-center items-center rounded-full overflow-hidden bg-green-100 w-24 h-24 text-green-600">
            {user?.profilePic ? (
              <img
                src={user?.profilePic}
                className="w-full h-full object-cover"
                alt={user?.name}
              />
            ) : (
              <FaUserLarge />
            )}
          </div>
          <p className="capitalize text-xl font-semibold text-green-900 truncate max-w-full text-center">
            {user?.name || "Admin User"}
          </p>
          <p className="text-sm font-medium text-green-700 uppercase tracking-wide">
            {user?.role || "Role"}
          </p>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col p-6 space-y-3 flex-grow">
          <Link
            to={"all-users"}
            className="px-5 py-3 rounded-lg text-green-800 font-semibold hover:bg-green-100 hover:text-green-900 transition shadow-sm"
          >
            All Users
          </Link>
          <Link
            to={"all-hotels"}
            className="px-5 py-3 rounded-lg text-green-800 font-semibold hover:bg-green-100 hover:text-green-900 transition shadow-sm"
          >
            All Hotels
          </Link>
          <Link
            to={"all-ads"}
            className="px-5 py-3 rounded-lg text-green-800 font-semibold hover:bg-green-100 hover:text-green-900 transition shadow-sm"
          >
            All Ads
          </Link>
          <Link
            to={"all-bookings"}
            className="px-5 py-3 rounded-lg text-green-800 font-semibold hover:bg-green-100 hover:text-green-900 transition shadow-sm"
          >
            All Bookings
          </Link>
        </nav>

        <footer className="p-4 text-center text-green-600 text-xs border-t border-green-200">
          &copy; {new Date().getFullYear()} Your Company
        </footer>
      </aside>

      <main className="flex-grow h-full p-8 bg-white rounded-l-lg shadow-inner overflow-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default Adminpanel;
