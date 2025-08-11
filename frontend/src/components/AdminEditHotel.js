import React, { useState, useEffect } from "react";
import { CgClose } from "react-icons/cg";
import { FaCloudUploadAlt } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import SummaryApi from "../common";
import { toast } from "react-toastify";
import imageTobase64 from "../helpers/imageTobase64";

const AdminEditHotel = ({ onClose, hotelData, fetchData }) => {
  const [data, setData] = useState({
    name: "",
    description: "",
    city: "",
    country: "",
    images: [],
    roomType: "",
    pricePerNight: "",
    maxGuests: "",
    available: true,
    availabilityFrom: "",
    availabilityTo: "",
    contactPhone: "",
    contactEmail: "",
    status: "active",
  });

  const [loading, setLoading] = useState(false);

  // Initialize form state with hotelData on mount/update
  useEffect(() => {
    if (hotelData) {
      setData({
        name: hotelData.name || "",
        description: hotelData.description || "",
        city: hotelData.city || "",
        country: hotelData.country || "",
        images: hotelData.images || [],
        roomType: hotelData.roomType || "",
        pricePerNight: hotelData.pricePerNight || "",
        maxGuests: hotelData.maxGuests || "",
        available: hotelData.available ?? true,
        availabilityFrom: hotelData.availabilityFrom
          ? new Date(hotelData.availabilityFrom).toISOString().slice(0, 10)
          : "",
        availabilityTo: hotelData.availabilityTo
          ? new Date(hotelData.availabilityTo).toISOString().slice(0, 10)
          : "",
        contactPhone: hotelData.contactPhone || "",
        contactEmail: hotelData.contactEmail || "",
        status: hotelData.status || "active",
      });
    }
  }, [hotelData]);

  const handleOnChange = (e) => {
    const { name, value, type, checked } = e.target;
    setData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleUploadImage = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const base64 = await imageTobase64(file);
    setData((prev) => ({
      ...prev,
      images: [...prev.images, base64],
    }));
  };

  const handleDeleteImage = (index) => {
    setData((prev) => {
      const newImages = [...prev.images];
      newImages.splice(index, 1);
      return { ...prev, images: newImages };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Prepare payload with correct id and data keys
    const payload = {
      id: hotelData._id, // note: backend expects `id` not `_id`
      ...data,
      pricePerNight: Number(data.pricePerNight),
      maxGuests: Number(data.maxGuests),
      availabilityFrom: new Date(data.availabilityFrom),
      availabilityTo: new Date(data.availabilityTo),
      available: Boolean(data.available),
    };

    try {
      const res = await fetch(SummaryApi.updateHotel.url, {
        method: SummaryApi.updateHotel.method,
        headers: { "Content-Type": "application/json" },
        credentials: "include", // <-- send cookies including token
        body: JSON.stringify(payload),
      });

      const json = await res.json();

      if (json.success) {
        toast.success(json.message);
        fetchData();
        onClose();
      } else {
        toast.error(json.message || "Something went wrong");
      }
    } catch (error) {
      toast.error("Update failed. Please try again.");
      console.error(error);
    }

    setLoading(false);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-lg p-6 relative max-h-[90vh] overflow-y-auto">
        {/* Close button */}
        <button
          className="absolute top-3 right-3 text-gray-600 hover:text-black"
          onClick={onClose}
        >
          <CgClose size={24} />
        </button>

        <h2 className="text-2xl font-bold mb-4">Edit Hotel</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div>
            <label className="block text-gray-700 font-semibold mb-1">
              Name
            </label>
            <input
              type="text"
              name="name"
              value={data.name}
              onChange={handleOnChange}
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-gray-700 font-semibold mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={data.description}
              onChange={handleOnChange}
              className="w-full border rounded px-3 py-2 resize-none"
              rows={3}
              required
            />
          </div>

          {/* City & Country */}
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-gray-700 font-semibold mb-1">
                City
              </label>
              <input
                type="text"
                name="city"
                value={data.city}
                onChange={handleOnChange}
                className="w-full border rounded px-3 py-2"
                required
              />
            </div>
            <div className="flex-1">
              <label className="block text-gray-700 font-semibold mb-1">
                Country
              </label>
              <input
                type="text"
                name="country"
                value={data.country}
                onChange={handleOnChange}
                className="w-full border rounded px-3 py-2"
                required
              />
            </div>
          </div>

          {/* Room Type */}
          <div>
            <label className="block text-gray-700 font-semibold mb-1">
              Room Type
            </label>
            <input
              type="text"
              name="roomType"
              value={data.roomType}
              onChange={handleOnChange}
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>

          {/* Price per Night */}
          <div>
            <label className="block text-gray-700 font-semibold mb-1">
              Price Per Night
            </label>
            <input
              type="number"
              name="pricePerNight"
              value={data.pricePerNight}
              onChange={handleOnChange}
              className="w-full border rounded px-3 py-2"
              required
              min={0}
            />
          </div>

          {/* Max Guests */}
          <div>
            <label className="block text-gray-700 font-semibold mb-1">
              Max Guests
            </label>
            <input
              type="number"
              name="maxGuests"
              value={data.maxGuests}
              onChange={handleOnChange}
              className="w-full border rounded px-3 py-2"
              required
              min={1}
            />
          </div>

          {/* Availability */}
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-gray-700 font-semibold mb-1">
                Availability From
              </label>
              <input
                type="date"
                name="availabilityFrom"
                value={data.availabilityFrom}
                onChange={handleOnChange}
                className="w-full border rounded px-3 py-2"
                required
              />
            </div>
            <div className="flex-1">
              <label className="block text-gray-700 font-semibold mb-1">
                Availability To
              </label>
              <input
                type="date"
                name="availabilityTo"
                value={data.availabilityTo}
                onChange={handleOnChange}
                className="w-full border rounded px-3 py-2"
                required
              />
            </div>
          </div>

          {/* Availability checkbox */}
          <div>
            <label className="inline-flex items-center gap-2">
              <input
                type="checkbox"
                name="available"
                checked={data.available}
                onChange={handleOnChange}
                className="form-checkbox"
              />
              <span>Available</span>
            </label>
          </div>

          {/* Contact Phone & Email */}
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-gray-700 font-semibold mb-1">
                Contact Phone
              </label>
              <input
                type="text"
                name="contactPhone"
                value={data.contactPhone}
                onChange={handleOnChange}
                className="w-full border rounded px-3 py-2"
              />
            </div>
            <div className="flex-1">
              <label className="block text-gray-700 font-semibold mb-1">
                Contact Email
              </label>
              <input
                type="email"
                name="contactEmail"
                value={data.contactEmail}
                onChange={handleOnChange}
                className="w-full border rounded px-3 py-2"
              />
            </div>
          </div>

          {/* Status */}
          <div>
            <label className="block text-gray-700 font-semibold mb-1">
              Status
            </label>
            <select
              name="status"
              value={data.status}
              onChange={handleOnChange}
              className="w-full border rounded px-3 py-2"
              required
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          {/* Images Upload */}
          <div>
            <label className="block text-gray-700 font-semibold mb-1">
              Hotel Images
            </label>
            <div className="flex gap-2 flex-wrap mb-2">
              {data.images.map((img, index) => (
                <div
                  key={index}
                  className="relative w-24 h-24 border rounded overflow-hidden"
                >
                  <img
                    src={img}
                    alt={`hotel-${index}`}
                    className="object-cover w-full h-full"
                  />
                  <button
                    type="button"
                    onClick={() => handleDeleteImage(index)}
                    className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-1 hover:bg-red-700"
                  >
                    <MdDelete size={16} />
                  </button>
                </div>
              ))}
            </div>
            <label className="inline-flex items-center gap-2 cursor-pointer text-blue-600 hover:text-blue-800">
              <FaCloudUploadAlt size={18} />
              <span>Upload Image</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleUploadImage}
                className="hidden"
              />
            </label>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded"
          >
            {loading ? "Updating..." : "Update Hotel"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminEditHotel;
