import React, { useState } from "react";
import { CgClose } from "react-icons/cg";
import { FaCloudUploadAlt } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import imageTobase64 from "../helpers/imageTobase64";
import SummaryApi from "../common";
import { toast } from "react-toastify";
import countryCityList from "../helpers/countryCityList";

const UploadHotel = ({ onClose, fetchData }) => {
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

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Update city dropdown when country changes
  const handleCountryChange = (e) => {
    const countryValue = e.target.value;
    setData((prev) => ({
      ...prev,
      country: countryValue,
      city: "", // reset city on country change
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

    if (
      !data.name ||
      !data.description ||
      !data.city ||
      !data.country ||
      !data.roomType ||
      !data.pricePerNight ||
      !data.maxGuests ||
      !data.availabilityFrom ||
      !data.availabilityTo
    ) {
      toast.error("Please fill all required fields");
      return;
    }

    const payload = {
      ...data,
      pricePerNight: Number(data.pricePerNight),
      maxGuests: Number(data.maxGuests),
      availabilityFrom: new Date(data.availabilityFrom),
      availabilityTo: new Date(data.availabilityTo),
    };

    try {
      const response = await fetch(SummaryApi.createHotel.url, {
        method: SummaryApi.createHotel.method,
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const resData = await response.json();

      if (resData.success) {
        toast.success(resData.message);
        onClose();
        fetchData();
      } else {
        toast.error(resData.message);
      }
    } catch (error) {
      toast.error("Failed to create hotel");
    }
  };

  // Get cities for selected country
  const selectedCountry = countryCityList.find((c) => c.value === data.country);
  const cities = selectedCountry ? selectedCountry.cities : [];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center p-4">
      <div className="bg-white rounded-lg w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-lg p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-2xl font-bold text-green-700">Create Hotel</h2>
          <button
            onClick={onClose}
            className="text-green-700 hover:text-red-600 transition text-3xl"
            aria-label="Close modal"
          >
            <CgClose />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block font-semibold mb-1 text-green-800">
              Name *
            </label>
            <input
              type="text"
              name="name"
              value={data.name}
              onChange={handleChange}
              className="w-full p-2 border border-green-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-1 text-green-800">
              Description *
            </label>
            <textarea
              name="description"
              value={data.description}
              onChange={handleChange}
              rows={3}
              className="w-full p-2 border border-green-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />
          </div>

          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block font-semibold mb-1 text-green-800">
                Country *
              </label>
              <select
                name="country"
                value={data.country}
                onChange={handleCountryChange}
                className="w-full p-2 border border-green-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
                required
              >
                <option value="" disabled>
                  Select country
                </option>
                {countryCityList.map((country) => (
                  <option key={country.id} value={country.value}>
                    {country.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex-1">
              <label className="block font-semibold mb-1 text-green-800">
                City *
              </label>
              <select
                name="city"
                value={data.city}
                onChange={handleChange}
                className="w-full p-2 border border-green-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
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

          <div>
            <label className="block font-semibold mb-1 text-green-800">
              Room Type *
            </label>
            <select
              name="roomType"
              value={data.roomType}
              onChange={handleChange}
              className="w-full p-2 border border-green-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            >
              <option value="" disabled>
                Select room type
              </option>
              {roomTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block font-semibold mb-1 text-green-800">
                Price per Night *
              </label>
              <input
                type="number"
                name="pricePerNight"
                value={data.pricePerNight}
                onChange={handleChange}
                className="w-full p-2 border border-green-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
                min="0"
                required
              />
            </div>

            <div className="flex-1">
              <label className="block font-semibold mb-1 text-green-800">
                Max Guests *
              </label>
              <input
                type="number"
                name="maxGuests"
                value={data.maxGuests}
                onChange={handleChange}
                className="w-full p-2 border border-green-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
                min="1"
                required
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="available"
              name="available"
              checked={data.available}
              onChange={handleChange}
              className="w-5 h-5 text-green-600 focus:ring-green-500 border border-green-300 rounded"
            />
            <label
              htmlFor="available"
              className="select-none font-semibold text-green-800"
            >
              Available
            </label>
          </div>

          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block font-semibold mb-1 text-green-800">
                Availability From *
              </label>
              <input
                type="date"
                name="availabilityFrom"
                value={data.availabilityFrom}
                onChange={handleChange}
                className="w-full p-2 border border-green-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
                required
              />
            </div>
            <div className="flex-1">
              <label className="block font-semibold mb-1 text-green-800">
                Availability To *
              </label>
              <input
                type="date"
                name="availabilityTo"
                value={data.availabilityTo}
                onChange={handleChange}
                className="w-full p-2 border border-green-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
                required
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold mb-1 text-green-800">
              Contact Phone
            </label>
            <input
              type="text"
              name="contactPhone"
              value={data.contactPhone}
              onChange={handleChange}
              className="w-full p-2 border border-green-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1 text-green-800">
              Contact Email
            </label>
            <input
              type="email"
              name="contactEmail"
              value={data.contactEmail}
              onChange={handleChange}
              className="w-full p-2 border border-green-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2 text-green-800">
              Hotel Images
            </label>
            <label
              htmlFor="uploadImageInput"
              className="flex items-center gap-2 p-3 border-2 border-dashed border-green-400 rounded cursor-pointer bg-green-50 hover:bg-green-100 transition"
            >
              <FaCloudUploadAlt size={24} className="text-green-600" />
              <span className="text-green-700 font-medium">Upload Image</span>
              <input
                type="file"
                id="uploadImageInput"
                className="hidden"
                accept="image/*"
                onChange={handleUploadImage}
              />
            </label>

            <div className="flex flex-wrap gap-3 mt-3">
              {data.images.map((img, i) => (
                <div
                  key={i}
                  className="relative rounded border border-green-300 shadow-sm"
                >
                  <img
                    src={img}
                    alt={`hotel-${i}`}
                    className="w-20 h-20 object-cover rounded"
                  />
                  <button
                    type="button"
                    onClick={() => handleDeleteImage(i)}
                    className="absolute top-0 right-0 bg-red-600 text-white rounded-full p-1 hover:bg-red-700"
                    aria-label="Delete image"
                  >
                    <MdDelete size={18} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded transition"
          >
            Create Hotel
          </button>
        </form>
      </div>
    </div>
  );
};

export default UploadHotel;
