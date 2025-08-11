import React, {  useEffect, useState } from "react";
import SummaryApi from "../common";
import { toast } from "react-toastify";
import moment from "moment";
import { FiEdit } from "react-icons/fi";
import { MdDelete } from "react-icons/md";
import ChangeUserRole from "../components/ChangeUserRole";
import DisplayUserDetails from "../components/DisplayUserDetails";
import { ImProfile } from "react-icons/im";
import DeleteUserDetails from "../components/DeleteUserDetails";
import { ThreeDots } from "react-loader-spinner";

const AllUsers = () => {
  const [showOneUser, setShowOneUser] = useState(false);
  const [showLoader, setShowLoader] = useState(false);
  const [allUser, setAllUsers] = useState([]);
  const [oneUser, setOneUsers] = useState(null);
  const [openUpdateRole, setOpenUpdateRole] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [openUserDetails, setOpenUserDetails] = useState(false);
  const [updateUserDetails, setUpdateUserDetails] = useState({
    email: "",
    name: "",
    role: "",
    _id: "",
    profilePic: "",
  });

  // Single search string instead of email only
  const [data, setData] = useState({
    search: "",
  });

  const fetchAllusers = async () => {
    setShowLoader(true);
    try {
      const fetchData = await fetch(SummaryApi.allUser.url, {
        method: SummaryApi.allUser.method,
        credentials: "include",
      });

      const dataResponse = await fetchData.json();

      if (dataResponse.success) {
        setAllUsers(dataResponse.data);
      } else if (dataResponse.error) {
        toast.error(dataResponse.message);
      }
    } catch (error) {
      toast.error("Failed to fetch users.");
    }
    setShowLoader(false);
  };

  useEffect(() => {
    fetchAllusers();
  }, []);

 

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setData((preve) => ({
      ...preve,
      [name]: value,
    }));
  };

  // Local filtering function on submit
  const handleUserSubmit = (e) => {
    e.preventDefault();
    const keyword = data.search.trim().toLowerCase();

    if (!keyword) {
      // Empty search, show all users
      setShowOneUser(false);
      setOneUsers(null);
      return;
    }

    const filtered = allUser.filter(
      (user) =>
        (user.name && user.name.toLowerCase().includes(keyword)) ||
        (user.email && user.email.toLowerCase().includes(keyword)) ||
        (user.role && user.role.toLowerCase().includes(keyword))
    );

    if (filtered.length > 0) {
      setOneUsers(filtered.length === 1 ? filtered[0] : filtered);
      setShowOneUser(true);
      toast.success(`Found ${filtered.length} user(s)`);
    } else {
      setShowOneUser(true);
      setOneUsers([]);
      toast.error("No users found.");
    }
  };

  const usersToShow = showOneUser
    ? Array.isArray(oneUser)
      ? oneUser
      : oneUser
      ? [oneUser]
      : []
    : allUser;

  return (
    <div className="min-h-screen bg-green-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Search bar */}
        <form
          onSubmit={handleUserSubmit}
          className="flex flex-col sm:flex-row items-center justify-center mb-8 gap-4"
        >
          <input
            type="text"
            placeholder="Search by name, email or role"
            name="search"
            value={data.search}
            onChange={handleOnChange}
            className="w-full sm:w-80 p-3 rounded-full border border-green-300 focus:outline-none focus:ring-2 focus:ring-green-400 bg-green-100 text-green-900 placeholder-green-600 transition"
            autoComplete="off"
          />
          <button
            type="submit"
            className="bg-gradient-to-r from-green-500 to-green-700 hover:from-green-600 hover:to-green-800 text-white font-semibold py-3 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 hover:shadow-xl select-none"
          >
            Search
          </button>
        </form>

        {/* Table container */}
        <div className="overflow-x-auto bg-white rounded-xl shadow-md border border-green-200">
          <table className="w-full min-w-[700px] border-collapse">
            <thead>
              <tr className="bg-green-200 text-green-900 uppercase text-sm font-semibold tracking-wide">
                <th className="py-3 px-4 border-b border-green-300">Sr.</th>
                <th className="py-3 px-4 border-b border-green-300 text-left">
                  Name
                </th>
                <th className="py-3 px-4 border-b border-green-300 text-left">
                  Email
                </th>
                <th className="py-3 px-4 border-b border-green-300 text-left">
                  Role
                </th>
                <th className="py-3 px-4 border-b border-green-300 text-left">
                  Created Date
                </th>
                <th className="py-3 px-4 border-b border-green-300 text-center">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {showLoader ? (
                <tr>
                  <td colSpan="6" className="text-center py-10">
                    <ThreeDots color="#22c55e" height={60} width={60} />
                  </td>
                </tr>
              ) : usersToShow.length === 0 ? (
                <tr>
                  <td
                    colSpan="6"
                    className="text-center py-10 text-green-700 font-semibold"
                  >
                    No users found.
                  </td>
                </tr>
              ) : (
                usersToShow.map((el, index) => (
                  <tr
                    key={el._id || index}
                    className={index % 2 === 0 ? "bg-green-50" : "bg-white"}
                  >
                    <td className="py-3 px-4 border-b border-green-200 text-center">
                      {index + 1}
                    </td>
                    <td className="py-3 px-4 border-b border-green-200">{el?.name}</td>
                    <td className="py-3 px-4 border-b border-green-200">{el?.email}</td>
                    <td className="py-3 px-4 border-b border-green-200">{el?.role}</td>
                    <td className="py-3 px-4 border-b border-green-200">
                      {moment(el?.createdAt).format("LLL")}
                    </td>
                    <td className="py-3 px-4 border-b border-green-200 text-center space-x-3">
                      <button
                        className="bg-green-200 p-2 rounded-full cursor-pointer hover:bg-green-600 hover:text-white transition"
                        onClick={() => {
                          setUpdateUserDetails(el);
                          setOpenUpdateRole(true);
                        }}
                        aria-label="Edit user role"
                      >
                        <FiEdit size={18} />
                      </button>
                      <button
                        className="bg-green-200 p-2 rounded-full cursor-pointer hover:bg-red-600 hover:text-white transition"
                        onClick={() => {
                          setUpdateUserDetails(el);
                          setOpenDelete(true);
                        }}
                        aria-label="Delete user"
                      >
                        <MdDelete size={18} />
                      </button>
                      <button
                        className="bg-green-200 p-2 rounded-full cursor-pointer hover:bg-blue-500 hover:text-white transition"
                        onClick={() => {
                          setUpdateUserDetails(el);
                          setOpenUserDetails(true);
                        }}
                        aria-label="View user details"
                      >
                        <ImProfile size={18} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Modals */}
        {openDelete && (
          <DeleteUserDetails
            onClose={() => setOpenDelete(false)}
            name={updateUserDetails.name}
            email={updateUserDetails.email}
            role={updateUserDetails.role}
            userId={updateUserDetails._id}
            profilePic={updateUserDetails.profilePic}
            callFunc={fetchAllusers}
          />
        )}

        {openUserDetails && (
          <DisplayUserDetails
            onClose={() => setOpenUserDetails(false)}
            name={updateUserDetails.name}
            email={updateUserDetails.email}
            role={updateUserDetails.role}
            userId={updateUserDetails._id}
            profilePic={updateUserDetails.profilePic}
            callFunc={fetchAllusers}
          />
        )}

        {openUpdateRole && (
          <ChangeUserRole
            onClose={() => setOpenUpdateRole(false)}
            name={updateUserDetails.name}
            email={updateUserDetails.email}
            role={updateUserDetails.role}
            userId={updateUserDetails._id}
            callFunc={fetchAllusers}
          />
        )}
      </div>
    </div>
  );
};

export default AllUsers;
