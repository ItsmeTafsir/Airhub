import React, { useEffect, useState } from "react";
import { IoClose, IoCamera, IoPersonSharp, IoMailSharp, IoShieldSharp, IoCheckmarkCircle, IoCloseCircle } from "react-icons/io5";
import { FaUserLarge, FaSpinner } from "react-icons/fa6";
import SummaryApi from "../common";
import { toast } from "react-toastify";
import imageTobase64 from "../helpers/imageTobase64";

const ProfileDisplay = ({
  name,
  email,
  role,
  userId,
  onClose,
  profilePic,
  callFunc,
}) => {
  const [newProfilePic, setNewProfilePic] = useState("");
  const [imgError, setImgError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
 
  const [previewImage, setPreviewImage] = useState(profilePic);

  const [data, setData] = useState({
    userId: userId,
    newemail: email,
    newname: name,
    newprofilepic: profilePic
  });

  const [originalData, setOriginalData] = useState({
    newemail: email,
    newname: name,
    newprofilepic: profilePic
  });

  const hasChanges = () => {
    return (
      data.newemail !== originalData.newemail ||
      data.newname !== originalData.newname ||
      data.newprofilepic !== originalData.newprofilepic
    );
  };

  const handleUploadPic = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error('Please select a valid image file');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image size should be less than 5MB');
      return;
    }

    try {
      const imagePic = await imageTobase64(file);
      setData((prev) => ({
        ...prev,
        newprofilepic: imagePic
      }));
      setPreviewImage(imagePic);
      setNewProfilePic(imagePic);
      setImgError(false);
    } catch (error) {
      toast.error('Failed to process image');
    }
  };

  const updateUserProfile = async () => {
    if (!hasChanges()) {
      toast.info('No changes to save');
      return;
    }

    setIsLoading(true);
    try {
      const fetchResponse = await fetch(SummaryApi.updateProfile.url, {
        method: SummaryApi.updateProfile.method,
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          userId: userId,
          email: data.newemail,
          name: data.newname,
          profilePic: data.newprofilepic
        })
      });

      const responseData = await fetchResponse.json();

      if (responseData.success) {
        toast.success(responseData.message);
        setOriginalData({
          newemail: data.newemail,
          newname: data.newname,
          newprofilepic: data.newprofilepic
        });
        setTimeout(() => {
          onClose();
          callFunc();
        }, 1000);
      } else {
        toast.error(responseData.message || 'Failed to update profile');
      }
    } catch (error) {
      toast.error('Network error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    if (hasChanges()) {
      if (window.confirm('You have unsaved changes. Are you sure you want to cancel?')) {
        setData({
          ...data,
          newemail: originalData.newemail,
          newname: originalData.newname,
          newprofilepic: originalData.newprofilepic
        });
        setPreviewImage(originalData.newprofilepic);
        onClose();
      }
    } else {
      onClose();
    }
  };

  // Close modal on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        handleCancel();
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [hasChanges()]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="relative bg-white/95 backdrop-blur-lg shadow-2xl w-full max-w-md rounded-3xl border border-gray-200 overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="relative bg-gradient-to-br from-emerald-50 via-emerald-100 to-emerald-200 px-6 py-8 text-center">
          <button
            className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/80 text-gray-600 hover:text-gray-800 transition-all duration-200 group"
            onClick={handleCancel}
            aria-label="Close profile"
          >
            <IoClose className="text-xl group-hover:scale-110 transition-transform" />
          </button>
          
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
              <IoPersonSharp className="text-white text-lg" />
            </div>
            <h1 className="text-2xl font-bold text-gray-800">Profile Settings</h1>
          </div>
          <p className="text-emerald-700 text-sm">Manage your account information</p>
        </div>

        <div className="p-6 space-y-6">
          {/* Profile Picture Section */}
          <div className="flex flex-col items-center space-y-4">
            <div className="relative group">
              <div className="w-28 h-28 rounded-full overflow-hidden ring-4 ring-emerald-200 shadow-lg transition-all duration-200 group-hover:ring-emerald-300">
                {previewImage && !imgError ? (
                  <img
                    src={previewImage}
                    alt="Profile"
                    className="w-full h-full object-cover transition-transform group-hover:scale-110"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center">
                    <FaUserLarge className="text-4xl text-emerald-600" />
                  </div>
                )}
              </div>
              
              {/* Upload overlay */}
              <label className="absolute inset-0 flex items-center justify-center bg-black/60 text-white rounded-full opacity-0 group-hover:opacity-100 transition-all duration-200 cursor-pointer">
                <div className="text-center">
                  <IoCamera className="text-2xl mx-auto mb-1" />
                  <span className="text-xs font-medium">Change Photo</span>
                </div>
                <input
                  type="file"
                  className="hidden"
                  accept="image/*"
                  onChange={handleUploadPic}
                />
              </label>
            </div>
            
            <div className="text-center">
              <p className="text-sm text-gray-600">Click on the image to upload a new photo</p>
              <p className="text-xs text-gray-400 mt-1">Max size: 5MB • JPG, PNG, GIF</p>
            </div>
          </div>

          {/* Form Fields */}
          <div className="space-y-5">
            {/* Name Field */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                <IoPersonSharp className="text-emerald-600" />
                Full Name
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={data.newname}
                  onChange={(e) => setData({ ...data, newname: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-300 focus:border-transparent focus:bg-white transition-all duration-200"
                  placeholder="Enter your full name"
                />
              </div>
            </div>

            {/* Email Field */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                <IoMailSharp className="text-emerald-600" />
                Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={data.newemail}
                  onChange={(e) => setData({ ...data, newemail: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-300 focus:border-transparent focus:bg-white transition-all duration-200"
                  placeholder="Enter your email address"
                />
              </div>
            </div>

            {/* Role Field (Read-only) */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                <IoShieldSharp className="text-emerald-600" />
                Role
              </label>
              <div className="px-4 py-3 bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200 rounded-xl">
                <div className="flex items-center justify-between">
                  <span className="text-gray-800 font-medium capitalize">{role}</span>
                  <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-semibold rounded-full">
                    {role.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Change Indicator */}
          {hasChanges() && (
            <div className="flex items-center gap-2 px-4 py-2 bg-amber-50 border border-amber-200 rounded-xl">
              <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></div>
              <span className="text-amber-700 text-sm font-medium">You have unsaved changes</span>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              onClick={updateUserProfile}
              disabled={isLoading || !hasChanges()}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 disabled:from-gray-300 disabled:to-gray-400 text-white font-semibold rounded-xl transition-all duration-200 transform hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed shadow-lg hover:shadow-xl disabled:shadow-none flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <FaSpinner className="animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <IoCheckmarkCircle />
                  Save Changes
                </>
              )}
            </button>
            
            <button
              onClick={handleCancel}
              disabled={isLoading}
              className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <IoCloseCircle />
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileDisplay;