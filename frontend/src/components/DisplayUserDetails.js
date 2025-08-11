import React, { useState } from "react";
import { FaWindowClose } from "react-icons/fa";
import { FaUserLarge } from "react-icons/fa6";

const DisplayUserDetails = ({ name, email, role, onClose, profilePic }) => {
  const [imgError, setImgError] = useState(false);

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
          User Details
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
        </div>
      </div>
    </div>
  );
};

export default DisplayUserDetails;
