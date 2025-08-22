import React, { useState, useEffect } from "react";
import SummaryApi from "../common";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const BookingPopUp = ({ hotel, user, onClose }) => {
  const navigate = useNavigate();

  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [guests, setGuests] = useState(1);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [totalPrice, setTotalPrice] = useState(0);

  // Pre-fill guest info from user
  useEffect(() => {
    if (user) {
      setGuestName(user.userName || "");
      setGuestEmail(user.email || "");
    }
  }, [user]);

  const formatForInput = (dateStr) => {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${d.getFullYear()}-${month}-${day}`;
  };

  const minDate = formatForInput(hotel.availabilityFrom);
  const maxDate = formatForInput(hotel.availabilityTo);

  const calculateTotal = (inDate, outDate) => {
    if (!inDate || !outDate) return 0;
    const start = new Date(inDate);
    const end = new Date(outDate);
    let diffTime = end - start;
    let nights = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    if (nights < 1) nights = 1; // minimum 1 night charge
    return nights * hotel.pricePerNight;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user || !user.userId) {
      toast.error("You need to log in first to book!");
      navigate("/login");
      return;
    }

    if (new Date(checkOut) < new Date(checkIn)) {
      alert("Check-out date must be the same or after check-in date.");
      return;
    }

    if (guests > hotel.maxGuests) {
      alert(`Number of guests cannot exceed ${hotel.maxGuests}.`);
      return;
    }

    const total = calculateTotal(checkIn, checkOut);

    const bookingData = {
      hotelId: hotel.hotelId,
      userId: user.userId,
      hotelName: hotel.hotelName,
      roomType: hotel.roomType,
      guestName,
      guestEmail,
      guests,
      checkIn,
      checkOut,
      totalPrice: total,
    };

    try {
      const response = await fetch(SummaryApi.createBooking.url, {
        method: SummaryApi.createBooking.method,
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingData),
      });

      const resData = await response.json();

      if (resData.success) {
        toast.success(resData.message || "Booking confirmed!");
        onClose();
      } else {
        toast.error(resData.message || "Failed to confirm booking");
      }
    } catch (error) {
      console.error("Booking API error:", error);
      toast.error("Failed to confirm booking");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-xl relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 font-bold"
        >
          ✖
        </button>
        <h2 className="text-2xl font-bold text-green-800 mb-6">
          Book {hotel.hotelName}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-green-700 font-semibold mb-1">
              Guest Name
            </label>
            <input
              type="text"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              className="w-full border rounded p-2"
              required
            />
          </div>

          <div>
            <label className="block text-green-700 font-semibold mb-1">
              Guest Email
            </label>
            <input
              type="email"
              value={guestEmail}
              onChange={(e) => setGuestEmail(e.target.value)}
              className="w-full border rounded p-2"
              required
            />
          </div>

          <div>
            <label className="block text-green-700 font-semibold mb-1">
              Number of Guests
            </label>
            <input
              type="number"
              min={1}
              max={hotel.maxGuests}
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="w-full border rounded p-2"
              required
            />
            <small className="text-gray-500">
              Max {hotel.maxGuests} guests
            </small>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-green-700 font-semibold mb-1">
                Check In
              </label>
              <input
                type="date"
                value={checkIn}
                min={minDate}
                max={maxDate}
                onChange={(e) => {
                  setCheckIn(e.target.value);
                  setTotalPrice(calculateTotal(e.target.value, checkOut));
                }}
                className="w-full border rounded p-2"
                required
              />
            </div>
            <div>
              <label className="block text-green-700 font-semibold mb-1">
                Check Out
              </label>
              <input
                type="date"
                value={checkOut}
                min={minDate}
                max={maxDate}
                onChange={(e) => {
                  setCheckOut(e.target.value);
                  setTotalPrice(calculateTotal(checkIn, e.target.value));
                }}
                className="w-full border rounded p-2"
                required
              />
            </div>
          </div>

          <div className="text-right font-semibold text-green-800">
            Total: ${totalPrice}
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold py-3 rounded-xl mt-2 hover:from-green-600 hover:to-emerald-600"
          >
            Confirm Booking
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookingPopUp;
