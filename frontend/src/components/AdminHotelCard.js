import React, { useState } from "react";
import {
  MdDelete,
  MdEdit,
  MdLocationOn,
  MdPeople,
  MdPhone,
  MdEmail,
} from "react-icons/md";
import AdminEditHotel from "./AdminEditHotel";
import SummaryApi from "../common";
import { toast } from "react-toastify";

const AdminHotelCard = ({ data, fetchData }) => {
  const [editOpen, setEditOpen] = useState(false);

  if (!data) {
    return (
      <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl shadow-lg p-8 text-center border border-green-200">
        <div className="text-green-600 text-lg font-semibold">
          No hotel data available
        </div>
      </div>
    );
  }

  const {
    images,
    name,
    description,
    city,
    country,
    roomType,
    pricePerNight,
    maxGuests,
    available,
    status,
    availabilityFrom,
    availabilityTo,
    contactPhone,
    contactEmail,
  } = data;

  const formatDate = (dateStr) => {
    if (!dateStr) return "N/A";
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const handleDelete = async () => {
    try {
      const response = await fetch(SummaryApi.deleteHotel.url, {
        method: SummaryApi.deleteHotel.method,
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ id: data._id }),
      });

      const result = await response.json();

      if (result.success) {
        toast.success("Hotel deleted successfully");
        fetchData();
      } else {
        toast.error(result.message || "Failed to delete hotel");
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong while deleting");
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-green-100 overflow-hidden max-w-sm mx-auto">
      {/* Hotel Image */}
      <div className="relative">
        {images && images.length > 0 ? (
          <img
            src={images[0]}
            alt={name || "Hotel Image"}
            className="w-full h-56 object-cover"
          />
        ) : (
          <div className="w-full h-56 bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center">
            <div className="text-center">
              <div className="text-green-400 text-4xl mb-2">🏨</div>
              <span className="text-green-600 font-medium">
                No image available
              </span>
            </div>
          </div>
        )}

        {/* Availability Badge */}
        <div className="absolute top-4 right-4">
          <span
            className={`px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm ${
              status === "active"
                ? "bg-green-100/90 text-green-700 border border-green-200"
                : "bg-gray-100/90 text-gray-600 border border-gray-200"
            }`}
          >
            {status === "active" ? "Available" : "Unavailable"}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Header */}
        <div className="mb-4">
          <h2 className="text-xl font-bold text-gray-900 mb-2 leading-tight">
            {name || "Unnamed Hotel"}
          </h2>

          <div className="flex items-center text-green-600 mb-3">
            <MdLocationOn className="mr-1 flex-shrink-0" size={16} />
            <span className="text-sm font-medium">
              {city && country
                ? `${city}, ${country}`
                : "Location not provided"}
            </span>
          </div>

          {description && (
            <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">
              {description}
            </p>
          )}
        </div>

        {/* Details Grid */}
        <div className="space-y-4 mb-6">
          {/* Room & Price */}
          <div className="bg-green-50 rounded-lg p-4 border border-green-100">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-green-600 font-semibold uppercase tracking-wide mb-1">
                  Room Type
                </p>
                <p className="text-gray-900 font-medium">
                  {roomType || "Standard"}
                </p>
              </div>
              <div>
                <p className="text-xs text-green-600 font-semibold uppercase tracking-wide mb-1">
                  Price/Night
                </p>
                <p className="text-gray-900 font-bold text-lg">
                  ${pricePerNight ?? "N/A"}
                </p>
              </div>
            </div>
          </div>

          {/* Guests & Availability */}
          <div className="grid grid-cols-1 gap-3">
            <div className="flex items-center justify-between py-2">
              <div className="flex items-center text-gray-700">
                <MdPeople className="mr-2 text-green-600" size={16} />
                <span className="text-sm font-medium">Max Guests</span>
              </div>
              <span className="text-sm font-semibold text-gray-900">
                {maxGuests ?? "N/A"}
              </span>
            </div>

            <div className="py-2 border-t border-green-100">
              <p className="text-xs text-green-600 font-semibold uppercase tracking-wide mb-2">
                Availability Period
              </p>
              <p className="text-sm text-gray-700">
                {formatDate(availabilityFrom)} - {formatDate(availabilityTo)}
              </p>
            </div>
          </div>

          {/* Contact Info */}
          {(contactPhone || contactEmail) && (
            <div className="pt-3 border-t border-green-100">
              <p className="text-xs text-green-600 font-semibold uppercase tracking-wide mb-3">
                Contact Information
              </p>
              <div className="space-y-2">
                {contactPhone && (
                  <div className="flex items-center text-gray-700">
                    <MdPhone
                      className="mr-2 text-green-600 flex-shrink-0"
                      size={14}
                    />
                    <span className="text-sm">{contactPhone}</span>
                  </div>
                )}
                {contactEmail && (
                  <div className="flex items-center text-gray-700">
                    <MdEmail
                      className="mr-2 text-green-600 flex-shrink-0"
                      size={14}
                    />
                    <span className="text-sm truncate">{contactEmail}</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4 border-t border-green-100">
          <button
            onClick={() => setEditOpen(true)}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-all duration-200 shadow-sm hover:shadow-md"
            aria-label="Edit hotel"
          >
            <MdEdit size={18} />
            <span>Edit</span>
          </button>

          <button
            onClick={handleDelete}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-all duration-200 shadow-sm hover:shadow-md"
            aria-label="Delete hotel"
          >
            <MdDelete size={18} />
            <span>Delete</span>
          </button>
        </div>
      </div>

      {/* Edit Modal */}
      {editOpen && (
        <AdminEditHotel
          onClose={() => setEditOpen(false)}
          hotelData={data}
          fetchData={fetchData}
        />
      )}
    </div>
  );
};

export default AdminHotelCard;
