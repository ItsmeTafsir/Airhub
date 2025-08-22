import React, { useState, useEffect } from "react";
import { CgClose } from "react-icons/cg";
import { FaCloudUploadAlt, FaHotel } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import SummaryApi from "../common";
import { toast } from "react-toastify";
import imageTobase64 from "../helpers/imageTobase64";
import countryCityList from "../helpers/countryCityList";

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
  const roomTypes = [
    "Standard Room",
    "Deluxe Room",
    "Suite",
    "Deluxe Suite",
    "Ocean Suite",
    "Penthouse",
    "Cabin",
    "Villa",
  ];

  // Get cities for selected country
  const selectedCountry = countryCityList.find((c) => c.value === data.country);
  const cities = selectedCountry ? selectedCountry.cities : [];

  const handleCountryChange = (e) => {
    const countryValue = e.target.value;
    setData((prev) => ({
      ...prev,
      country: countryValue,
      city: "", // reset city on country change
    }));
  };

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
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl relative max-h-[95vh] overflow-hidden border border-gray-100 flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-50 to-green-50 px-8 py-6 border-b border-emerald-100 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-100 rounded-lg">
                <FaHotel className="text-emerald-600 text-xl" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Edit Hotel</h2>
                <p className="text-sm text-gray-600 mt-1">Update hotel information and settings</p>
              </div>
            </div>
            <button
              className="p-2 hover:bg-emerald-100 rounded-full transition-colors duration-200 text-gray-500 hover:text-gray-700"
              onClick={onClose}
            >
              <CgClose size={24} />
            </button>
          </div>
        </div>

        {/* Form Content */}
        <div className="p-8 overflow-y-auto flex-1">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Basic Information Section */}
            <div className="space-y-6">
              <div className="border-l-4 border-emerald-400 pl-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Basic Information</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Hotel Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={data.name}
                    onChange={handleOnChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors duration-200 bg-gray-50 focus:bg-white"
                    placeholder="Enter hotel name"
                    required
                  />
                </div>

                {/* Description */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Description *
                  </label>
                  <textarea
                    name="description"
                    value={data.description}
                    onChange={handleOnChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors duration-200 bg-gray-50 focus:bg-white resize-none"
                    rows={4}
                    placeholder="Describe the hotel and its amenities"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Location Section */}
            <div className="space-y-6">
              <div className="border-l-4 border-emerald-400 pl-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Location</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Country *
                  </label>
                  <select
                    name="country"
                    value={data.country}
                    onChange={handleCountryChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors duration-200 bg-gray-50 focus:bg-white"
                    required
                  >
                    <option value="" disabled>Select country</option>
                    {countryCityList.map((country) => (
                      <option key={country.id} value={country.value}>
                        {country.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    City *
                  </label>
                  <select
                    name="city"
                    value={data.city}
                    onChange={handleOnChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors duration-200 bg-gray-50 focus:bg-white disabled:bg-gray-100"
                    required
                    disabled={!data.country}
                  >
                    <option value="" disabled>
                      {data.country ? "Select city" : "Select country first"}
                    </option>
                    {cities.map((city) => (
                      <option key={city.id} value={city.value}>
                        {city.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Room Details Section */}
            <div className="space-y-6">
              <div className="border-l-4 border-emerald-400 pl-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Room Details</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Room Type *
                  </label>
                  <select
                    name="roomType"
                    value={data.roomType}
                    onChange={handleOnChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors duration-200 bg-gray-50 focus:bg-white"
                    required
                  >
                    <option value="" disabled>Select room type</option>
                    {roomTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Price per Night ($) *
                  </label>
                  <input
                    type="number"
                    name="pricePerNight"
                    value={data.pricePerNight}
                    onChange={handleOnChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors duration-200 bg-gray-50 focus:bg-white"
                    placeholder="0"
                    required
                    min={0}
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Max Guests *
                  </label>
                  <input
                    type="number"
                    name="maxGuests"
                    value={data.maxGuests}
                    onChange={handleOnChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors duration-200 bg-gray-50 focus:bg-white"
                    placeholder="1"
                    required
                    min={1}
                  />
                </div>
              </div>
            </div>

            {/* Availability Section */}
            <div className="space-y-6">
              <div className="border-l-4 border-emerald-400 pl-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Availability</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Available From *
                  </label>
                  <input
                    type="date"
                    name="availabilityFrom"
                    value={data.availabilityFrom}
                    onChange={handleOnChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors duration-200 bg-gray-50 focus:bg-white"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Available To *
                  </label>
                  <input
                    type="date"
                    name="availabilityTo"
                    value={data.availabilityTo}
                    onChange={handleOnChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors duration-200 bg-gray-50 focus:bg-white"
                    required
                  />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="available"
                    checked={data.available}
                    onChange={handleOnChange}
                    className="w-5 h-5 text-emerald-600 bg-gray-100 border-gray-300 rounded focus:ring-emerald-500 focus:ring-2"
                  />
                  <span className="ml-3 text-sm font-semibold text-gray-700">Currently Available</span>
                </label>
              </div>
            </div>

            {/* Contact Information Section */}
            <div className="space-y-6">
              <div className="border-l-4 border-emerald-400 pl-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Contact Information</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Contact Phone
                  </label>
                  <input
                    type="text"
                    name="contactPhone"
                    value={data.contactPhone}
                    onChange={handleOnChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors duration-200 bg-gray-50 focus:bg-white"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Contact Email
                  </label>
                  <input
                    type="email"
                    name="contactEmail"
                    value={data.contactEmail}
                    onChange={handleOnChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors duration-200 bg-gray-50 focus:bg-white"
                    placeholder="contact@hotel.com"
                  />
                </div>
              </div>
            </div>

            {/* Status Section */}
            <div className="space-y-6">
              <div className="border-l-4 border-emerald-400 pl-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Status</h3>
              </div>
              
              <div className="w-full md:w-1/3">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Hotel Status *
                </label>
                <select
                  name="status"
                  value={data.status}
                  onChange={handleOnChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors duration-200 bg-gray-50 focus:bg-white"
                  required
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>

            {/* Images Section */}
            <div className="space-y-6">
              <div className="border-l-4 border-emerald-400 pl-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Hotel Images</h3>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-6">
                {data.images.length > 0 && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    {data.images.map((img, index) => (
                      <div
                        key={index}
                        className="relative aspect-square border-2 border-gray-200 rounded-lg overflow-hidden group hover:border-emerald-300 transition-colors duration-200"
                      >
                        <img
                          src={img}
                          alt={`Hotel view ${index + 1}`}
                          className="object-cover w-full h-full"
                        />
                        <button
                          type="button"
                          onClick={() => handleDeleteImage(index)}
                          className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 hover:bg-red-600 transition-all duration-200"
                        >
                          <MdDelete size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                
                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-emerald-300 border-dashed rounded-lg cursor-pointer bg-emerald-50 hover:bg-emerald-100 transition-colors duration-200">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <FaCloudUploadAlt className="text-emerald-500 text-2xl mb-2" />
                    <p className="text-sm text-emerald-700 font-semibold">Click to upload image</p>
                    <p className="text-xs text-emerald-600">PNG, JPG, JPEG (MAX. 5MB)</p>
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleUploadImage}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-8 py-6 border-t border-gray-200 flex-shrink-0">
          <div className="flex gap-4 justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors duration-200 font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              onClick={handleSubmit}
              className="px-8 py-3 bg-gradient-to-r from-emerald-500 to-green-600 text-white rounded-lg hover:from-emerald-600 hover:to-green-700 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  Updating...
                </>
              ) : (
                "Update Hotel"
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminEditHotel;