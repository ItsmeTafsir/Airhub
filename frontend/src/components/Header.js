import React, { useEffect, useRef, useState } from "react";
import { BsCart4 } from "react-icons/bs";
import { FaUserLarge, FaBell } from "react-icons/fa6";
import { IoSearchSharp, IoClose } from "react-icons/io5";
import { HiMenuAlt3 } from "react-icons/hi";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Logo from "./Logo";
import SummaryApi from "../common";
import { toast } from "react-toastify";
import { setUserDetails } from "../store/userSlice";
import ROLE from "../common/role";
import ProfileDisplay from "./ProfileDisplay";

const Header = () => {
  const user = useSelector((state) => state?.user?.user);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  // Get search query from URL
  const URLSearch = new URLSearchParams(location?.search);
  const searchQuery = URLSearch.get("q") || "";

  // State management
  const [search, setSearch] = useState(searchQuery);
  const [menuDisplay, setMenuDisplay] = useState(false);
  const [profileDisplay, setProfileDisplay] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Refs for click outside detection
  const menuRef = useRef(null);
  const userIconRef = useRef(null);
  const mobileSearchRef = useRef(null);

  // Update search state when URL changes
  useEffect(() => {
    setSearch(searchQuery);
  }, [searchQuery]);

  // Handle click outside menus
  useEffect(() => {
    const onDocClick = (e) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target) &&
        userIconRef.current &&
        !userIconRef.current.contains(e.target)
      ) {
        setMenuDisplay(false);
      }
      if (
        mobileSearchRef.current &&
        !mobileSearchRef.current.contains(e.target)
      ) {
        setMobileSearchOpen(false);
      }
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle logout
  const handelLogout = async () => {
    try {
      const fetchData = await fetch(SummaryApi.logout_user.url, {
        method: SummaryApi.logout_user.method,
        credentials: "include",
      });
      const data = await fetchData.json();
      if (data.success) {
        toast.success(data.message);
        dispatch(setUserDetails(null));
        setProfileDisplay(false);
      } else if (data.error) {
        toast.error(data.message || "Logout failed");
      }
    } catch (err) {
      toast.error("Network error while logging out");
    }
  };

  // Handle user profile update callback
  const handleProfileUpdate = async () => {
    try {
      const response = await fetch(SummaryApi.current_user.url, {
        method: SummaryApi.current_user.method,
        credentials: "include",
      });
      const userData = await response.json();

      if (userData.success) {
        dispatch(setUserDetails(userData.data));
      }
    } catch (error) {
      console.error("Failed to refresh user data:", error);
    }
  };

  // Handle search form submission
  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/search?q=${encodeURIComponent(search.trim())}`);
    } else {
      navigate("/search");
    }
    setMobileSearchOpen(false);
  };

  // Handle search input change
  const handleSearchChange = (e) => {
    setSearch(e.target.value);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b transition-all duration-300 ${
          isScrolled ? "border-gray-200 shadow-lg" : "border-gray-100"
        }`}
      >
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
          {/* Left: Logo */}
          <div className="flex items-center gap-3 min-w-[160px]">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="transform transition-transform group-hover:scale-105">
                <Logo w={180} h={96} />
              </div>
            </Link>
          </div>

          {/* Center: Search (large screens) */}
          <div className="flex-1 flex items-center justify-center">
            <form
              onSubmit={handleSearch}
              className="hidden lg:flex items-center w-full max-w-2xl bg-gray-50/80 border border-gray-200/60 rounded-2xl shadow-sm hover:shadow-md focus-within:shadow-lg focus-within:bg-white focus-within:border-emerald-200 transition-all duration-200"
              role="search"
              aria-label="Search items"
            >
              <div className="pl-5 pr-2 py-3">
                <IoSearchSharp className="text-gray-400 text-lg" />
              </div>
              <input
                className="flex-1 py-3 pr-4 bg-transparent outline-none text-sm text-gray-700 placeholder-gray-400"
                type="text"
                value={search}
                onChange={handleSearchChange}
                placeholder="Find your items, hotels, or services..."
                aria-label="Search input"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="mr-2 p-1 rounded-full hover:bg-gray-100 transition-colors"
                  aria-label="Clear search"
                >
                  <IoClose className="text-gray-400 text-sm" />
                </button>
              )}
              <button
                type="submit"
                className="mr-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-medium text-sm transition-all duration-200 transform hover:scale-105 shadow-sm"
                aria-label="Search"
              >
                Search
              </button>
            </form>

            {/* Mobile search icon (smaller screens) */}
            <div className="lg:hidden flex items-center">
              <div ref={mobileSearchRef} className="relative">
                <button
                  aria-label="Open search"
                  onClick={() => setMobileSearchOpen((s) => !s)}
                  className="p-3 rounded-full hover:bg-gray-100 transition-all duration-200 relative group"
                >
                  <IoSearchSharp className="text-xl text-gray-700 group-hover:text-emerald-600 transition-colors" />
                </button>

                {mobileSearchOpen && (
                  <div className="absolute right-0 mt-2 w-[320px] bg-white/95 backdrop-blur-lg border border-gray-200 rounded-2xl shadow-xl p-4 z-50 animate-in slide-in-from-top-2 duration-200">
                    <form onSubmit={handleSearch}>
                      <div className="flex gap-3">
                        <div className="flex-1 relative">
                          <IoSearchSharp className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                          <input
                            type="text"
                            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none text-sm focus:border-emerald-300 focus:bg-white transition-all"
                            value={search}
                            onChange={handleSearchChange}
                            placeholder="Search items..."
                            aria-label="Mobile search input"
                            autoFocus
                          />
                        </div>
                        <button
                          type="submit"
                          className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white rounded-xl font-medium transition-all duration-200 transform hover:scale-105"
                        >
                          Go
                        </button>
                      </div>
                    </form>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right: actions */}
          <div className="flex items-center gap-2">
            {/* User avatar / menu */}
            <div className="relative" ref={menuRef}>
              {user?._id ? (
                <>
                  <button
                    ref={userIconRef}
                    onClick={() => setMenuDisplay((p) => !p)}
                    aria-haspopup="true"
                    aria-expanded={menuDisplay}
                    aria-label="User menu"
                    className="flex items-center gap-3 px-3 py-2 rounded-2xl hover:bg-gray-50 transition-all duration-200 group border border-transparent hover:border-gray-200"
                  >
                    <div className="relative">
                      {user?.profilePic ? (
                        <img
                          src={user.profilePic}
                          alt={user?.name}
                          className="w-9 h-9 rounded-full object-cover ring-2 ring-gray-200 group-hover:ring-emerald-300 transition-all"
                        />
                      ) : (
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-emerald-50 to-emerald-100 flex items-center justify-center text-emerald-700 ring-2 ring-emerald-200 group-hover:ring-emerald-300 transition-all">
                          <FaUserLarge className="text-sm" />
                        </div>
                      )}
                      <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                    </div>
                    <div className="hidden md:flex flex-col items-start">
                      <span className="text-sm font-semibold text-gray-700 leading-tight">
                        {user?.name?.split(" ")[0]}
                      </span>
                      <span className="text-xs text-gray-500 leading-tight capitalize">
                        {user?.role}
                      </span>
                    </div>
                    <HiMenuAlt3 className="hidden md:block text-gray-400 text-sm group-hover:text-gray-600 transition-colors" />
                  </button>

                  {menuDisplay && (
                    <div className="absolute right-0 mt-3 w-64 bg-white/95 backdrop-blur-lg border border-gray-200 rounded-2xl shadow-xl z-50 overflow-hidden animate-in slide-in-from-top-2 duration-200">
                      <div className="p-4 bg-gradient-to-r from-emerald-50 to-emerald-100 border-b border-emerald-200">
                        <div className="flex items-center gap-3">
                          {user?.profilePic ? (
                            <img
                              src={user.profilePic}
                              alt={user?.name}
                              className="w-12 h-12 rounded-full object-cover"
                            />
                          ) : (
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center text-emerald-700">
                              <FaUserLarge />
                            </div>
                          )}
                          <div>
                            <p className="font-semibold text-gray-800">
                              {user?.name}
                            </p>
                            <p className="text-sm text-gray-600">
                              {user?.email}
                            </p>
                          </div>
                        </div>
                      </div>

                      <nav className="py-2">
                        {user?.role === ROLE.ADMIN && (
                          <Link
                            to="/admin-panel/all-users"
                            className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                            onClick={() => setMenuDisplay(false)}
                          >
                            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                              <span className="text-blue-600 text-xs font-bold">
                                A
                              </span>
                            </div>
                            Admin Panel
                          </Link>
                        )}

                        <button
                          onClick={() => {
                            setProfileDisplay(true);
                            setMenuDisplay(false);
                          }}
                          className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
                        >
                          <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center">
                            <FaUserLarge className="text-emerald-600 text-xs" />
                          </div>
                          Profile Settings
                        </button>

                        {/* New My Bookings Link */}
                        <Link
                          to="/bookings"
                          className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-700 transition-colors"
                          onClick={() => setMenuDisplay(false)}
                        >
                          <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                            <span className="text-purple-600 text-xs font-bold">
                              B
                            </span>
                          </div>
                          My Bookings
                        </Link>

                        <div className="my-2 border-t border-gray-100" />

                        <button
                          onClick={() => {
                            setMenuDisplay(false);
                            handelLogout();
                          }}
                          className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-colors"
                        >
                          <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                            <span className="text-red-600 text-xs">→</span>
                          </div>
                          Logout
                        </button>
                      </nav>
                    </div>
                  )}
                </>
              ) : (
                <div className="flex items-center gap-3">
                  <Link
                    to="/login"
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 text-white text-sm font-medium hover:from-emerald-600 hover:to-emerald-700 transition-all duration-200 transform hover:scale-105 shadow-sm"
                  >
                    Log In
                  </Link>
                  <Link
                    to={"/sign-up"}
                    className="px-4 py-2 rounded-xl border-2 border-emerald-200 text-emerald-700 text-sm font-medium hover:bg-emerald-50 hover:border-emerald-300 transition-all duration-200"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Profile display modal */}
      {profileDisplay && user && (
        <ProfileDisplay
          onClose={() => setProfileDisplay(false)}
          name={user.name}
          email={user.email}
          role={user.role}
          userId={user._id}
          profilePic={user.profilePic}
          callFunc={handleProfileUpdate}
        />
      )}
    </>
  );
};

export default Header;
