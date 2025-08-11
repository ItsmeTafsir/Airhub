import React, { useState } from "react";
import { MdDelete, MdEdit } from "react-icons/md";
import AdminEditHotel from "./AdminEditHotel";
import SummaryApi from "../common";
import { toast } from "react-toastify";

const AdminHotelCard = ({ data, fetchData }) => {
  const [editOpen, setEditOpen] = useState(false);

  if (!data) {
    return (
      <div className="bg-green-50 rounded-xl shadow p-6 text-center text-green-700 font-medium">
        No hotel data available.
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
    availabilityFrom,
    availabilityTo,
    contactPhone,
    contactEmail,
  } = data;

  const formatDate = (dateStr) => {
    if (!dateStr) return "N/A";
    const d = new Date(dateStr);
    return d.toLocaleDateString();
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
    <div className="bg-green-50 rounded-xl shadow-md p-5 flex flex-col gap-4 max-w-xs border border-green-200 hover:shadow-lg transition-shadow duration-300">
      {/* Hotel Image */}
      {images && images.length > 0 ? (
        <img
          src={images[0]}
          alt={name || "Hotel Image"}
          className="w-full h-48 object-cover rounded-lg border border-green-300"
        />
      ) : (
        <div className="w-full h-48 bg-green-100 rounded-lg flex items-center justify-center text-green-400 font-semibold">
          No image available
        </div>
      )}

      {/* Hotel Info */}
      <div>
        <h2 className="text-xl font-semibold text-green-900">{name || "Unnamed Hotel"}</h2>
        <p className="text-green-700">
          {city && country ? `${city}, ${country}` : "Location not provided"}
        </p>
        <p className="text-green-600 text-sm mt-1 line-clamp-3">{description || "No description"}</p>

        <p className="mt-3 text-green-800 text-sm space-y-1">
          <span>
            <strong>Room:</strong> {roomType || "N/A"}
          </span>
          <br />
          <span>
            <strong>Price/Night:</strong> ${pricePerNight ?? "N/A"}
          </span>
          <br />
          <span>
            <strong>Max Guests:</strong> {maxGuests ?? "N/A"}
          </span>
          <br />
          <span>
            <strong>Available:</strong> {available ? "Yes" : "No"}
          </span>
          <br />
          <span>
            <strong>Availability:</strong> {formatDate(availabilityFrom)} - {formatDate(availabilityTo)}
          </span>
          <br />
          <span>
            <strong>Contact:</strong> {contactPhone || "N/A"} / {contactEmail || "N/A"}
          </span>
        </p>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3 mt-auto">
        <button
          onClick={() => setEditOpen(true)}
          className="flex items-center gap-1 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
          aria-label="Edit hotel"
        >
          <MdEdit size={20} /> Edit
        </button>
        <button
          onClick={handleDelete}
          className="flex items-center gap-1 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
          aria-label="Delete hotel"
        >
          <MdDelete size={20} /> Delete
        </button>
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
