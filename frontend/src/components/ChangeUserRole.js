import React, { useState } from "react";
import ROLE from "../common/role";
import { FaWindowClose } from "react-icons/fa";
import SummaryApi from "../common";
import { toast } from "react-toastify";

const ChangeUserRole = ({
  name,
  email,
  role,
  userId,
  onClose,
  callFunc,
}) => {
  const [userRole, setUserRole] = useState(role);
  const [userNewName, setUserNewName] = useState(name);
  const [userNewEmail, setUserNewEmail] = useState(email);

  const handleOnChangeSelect = (e) => {
    setUserRole(e.target.value);
  };
  const handleOnChangeName = (e) => {
    setUserNewName(e.target.value);
  };
  const handleOnChangeEmail = (e) => {
    setUserNewEmail(e.target.value);
  };

  const updateUserRole = async () => {
    const fetchResponse = await fetch(SummaryApi.updateUser.url, {
      method: SummaryApi.updateUser.method,
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userId: userId,
        role: userRole,
        name: userNewName,
        email: userNewEmail,
      }),
    });
    const responseData = await fetchResponse.json();

    if (responseData.success) {
      toast.success(responseData.message);
      onClose();
      callFunc();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-green-100 bg-opacity-60">
      <div className="relative bg-white shadow-xl rounded-lg max-w-lg w-full p-6">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-green-600 hover:text-green-800 transition"
          aria-label="Close modal"
        >
          <FaWindowClose size={26} />
        </button>

        <h2 className="text-center text-2xl font-semibold text-green-900 mb-6">
          Change User Details
        </h2>

        <div className="mb-4 text-green-800 font-medium">
          <p>
            Current Name: <span className="font-normal">{name}</span>
          </p>
          <input
            type="text"
            placeholder="Enter new name"
            name="newName"
            value={userNewName}
            onChange={handleOnChangeName}
            className="mt-2 w-full p-3 border border-green-300 rounded-lg bg-green-50 text-green-900 placeholder-green-600 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
          />
        </div>

        <div className="mb-4 text-green-800 font-medium">
          <p>
            Current Email: <span className="font-normal">{email}</span>
          </p>
          <input
            type="email"
            placeholder="Enter new email"
            name="newEmail"
            value={userNewEmail}
            onChange={handleOnChangeEmail}
            className="mt-2 w-full p-3 border border-green-300 rounded-lg bg-green-50 text-green-900 placeholder-green-600 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
          />
        </div>

        <div className="flex items-center justify-between mb-6">
          <label className="text-green-800 font-medium" htmlFor="role-select">
            Role:
          </label>
          <select
            id="role-select"
            className="border border-green-300 rounded-lg px-4 py-2 bg-green-50 text-green-900 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
            value={userRole}
            onChange={handleOnChangeSelect}
          >
            {Object.values(ROLE).map((el) => (
              <option key={el} value={el}>
                {el}
              </option>
            ))}
          </select>
        </div>

        <div className="flex justify-center space-x-4">
          <button
            onClick={updateUserRole}
            className="bg-gradient-to-r from-green-500 to-green-700 hover:from-green-600 hover:to-green-800 text-white font-semibold py-3 px-8 rounded-full shadow-md transition transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-green-300"
          >
            Change
          </button>
          <button
            onClick={onClose}
            className="bg-green-200 hover:bg-green-300 text-green-800 font-semibold py-3 px-8 rounded-full shadow-md transition focus:outline-none focus:ring-4 focus:ring-green-200"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChangeUserRole;
