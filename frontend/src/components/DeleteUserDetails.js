import React, { useState } from "react";
import { FaWindowClose } from "react-icons/fa";
import { FaUserLarge } from "react-icons/fa6";
import SummaryApi from "../common";
import { toast } from "react-toastify";

const DeleteUserDetails = ({
  name,
  email,
  role,
  userId,
  onClose,
  profilePic,
  callFunc,
}) => {
  const [imgError, setImgError] = useState(false);

  const deleteUser = async () => {
    const dataResponse = await fetch(SummaryApi.deleteUser.url, {
      method: SummaryApi.deleteUser.method,
      credentials: "include",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({ userId }),
    });
    const dataApi = await dataResponse.json();

    if (dataApi.success) {
      toast.success(dataApi.message);
      callFunc();
      onClose();
    }

    if (dataApi.error) {
      toast.error(dataApi.message);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-green-100 bg-opacity-60">
      <div className="relative bg-white rounded-lg max-w-lg w-full p-6 shadow-lg">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-green-600 hover:text-green-800 transition"
          aria-label="Close modal"
        >
          <FaWindowClose size={24} />
        </button>

        <h2 className="text-center text-2xl font-semibold text-green-900 mb-6">
          Delete User?
        </h2>

        <div className="flex flex-col items-center">
          {imgError ? (
            <FaUserLarge className="w-24 h-24 text-green-400 rounded-full shadow-md mt-4" />
          ) : (
            <img
              src={profilePic}
              alt="Profile"
              className="w-24 h-24 rounded-full shadow-md mt-4 object-cover"
              onError={() => setImgError(true)}
            />
          )}

          <div className="text-green-800 w-full text-center mt-4 space-y-2 font-medium">
            <p>
              <span className="font-semibold">Name:</span> {name}
            </p>
            <p>
              <span className="font-semibold">Email:</span> {email}
            </p>
            <p>
              <span className="font-semibold">Role:</span> {role}
            </p>
          </div>

          <div className="flex justify-center mt-8 space-x-4 w-full max-w-xs">
            <button
              onClick={deleteUser}
              className="bg-gradient-to-r from-green-600 to-green-800 hover:from-green-700 hover:to-green-900 text-white font-semibold py-2 px-6 rounded-full shadow-md transition transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-green-300"
            >
              Confirm
            </button>
            <button
              onClick={onClose}
              className="bg-green-200 hover:bg-green-300 text-green-900 font-semibold py-2 px-6 rounded-full shadow-md transition focus:outline-none focus:ring-4 focus:ring-green-200"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteUserDetails;
