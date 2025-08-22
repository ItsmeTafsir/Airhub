import React, { useEffect, useState } from "react";
import SummaryApi from "../common";

const AllBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setLoading(true);
        const res = await fetch(SummaryApi.getAllBookings.url, {
          method: SummaryApi.getAllBookings.method,
          credentials: "include",
        });

        const data = await res.json();
        if (data.success) {
          setBookings(data.data);
        } else {
          console.error("Failed to fetch bookings:", data.message);
        }
      } catch (err) {
        console.error("Error fetching bookings:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "confirmed":
        return "bg-green-100 text-green-800 border-green-200";
      case "cancelled":
        return "bg-red-100 text-red-800 border-red-200";
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getPaymentStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "paid":
      case "completed":
        return "text-green-700";
      case "pending":
        return "text-yellow-600";
      case "failed":
        return "text-red-600";
      default:
        return "text-gray-600";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
            <p className="text-green-700 font-medium">Loading bookings...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50">
      <div className="container mx-auto px-6 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-green-100">
            <h1 className="text-3xl font-bold text-green-800 mb-2">All Bookings</h1>
            <p className="text-green-600">Manage and view all hotel reservations</p>
            {bookings.length > 0 && (
              <div className="mt-4 inline-flex items-center px-3 py-1 rounded-full bg-green-100 text-green-800 text-sm font-medium">
                {bookings.length} booking{bookings.length !== 1 ? 's' : ''} found
              </div>
            )}
          </div>
        </div>

        {/* Bookings Grid */}
        {bookings.length === 0 ? (
          <div className="text-center py-16">
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-green-100 max-w-md mx-auto">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-green-800 mb-2">No Bookings Found</h3>
              <p className="text-green-600">There are no bookings to display at the moment.</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {bookings.map((booking) => (
              <div
                key={booking._id}
                className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-green-100 hover:border-green-200 transform hover:-translate-y-1"
              >
                {/* Hotel Header */}
                <div className="mb-4">
                  <h2 className="text-xl font-bold text-green-800 mb-2">{booking.hotelName}</h2>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-green-600 bg-green-50 px-2 py-1 rounded-lg">
                      {booking.roomType}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(booking.status)}`}>
                      {booking.status}
                    </span>
                  </div>
                </div>

                {/* Guest Information */}
                <div className="mb-4 p-3 bg-green-50/50 rounded-xl border border-green-100">
                  <h3 className="font-semibold text-green-800 mb-2 text-sm uppercase tracking-wide">Guest Details</h3>
                  <p className="text-sm text-gray-700 font-medium">{booking.guestName}</p>
                  <p className="text-xs text-gray-600">{booking.guestEmail}</p>
                  <p className="text-xs text-gray-600 mt-1">
                    {booking.guests} guest{booking.guests !== 1 ? 's' : ''}
                  </p>
                </div>

                {/* Booking Details */}
                <div className="mb-4 space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Check-in:</span>
                    <span className="font-medium text-gray-800">
                      {new Date(booking.checkIn).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Check-out:</span>
                    <span className="font-medium text-gray-800">
                      {new Date(booking.checkOut).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm pt-2 border-t border-green-100">
                    <span className="text-gray-600">Total Price:</span>
                    <span className="font-bold text-lg text-green-700">${booking.totalPrice}</span>
                  </div>
                </div>

                {/* Payment Information */}
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-3 border border-green-100">
                  <h3 className="font-semibold text-green-800 mb-2 text-sm uppercase tracking-wide">Payment Info</h3>
                  {booking.paymentInfo ? (
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Method:</span>
                        <span className="font-medium text-gray-800">{booking.paymentInfo.paymentMethod}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Amount:</span>
                        <span className="font-medium text-gray-800">${booking.paymentInfo.amount}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Status:</span>
                        <span className={`font-semibold ${getPaymentStatusColor(booking.paymentInfo.paymentStatus)}`}>
                          {booking.paymentInfo.paymentStatus}
                        </span>
                      </div>
                      
                      {/* Additional Payment Details */}
                      {booking.paymentInfo.paymentDetails &&
                        Object.keys(booking.paymentInfo.paymentDetails).map((key) => (
                          <div key={key} className="flex items-center justify-between text-xs">
                            <span className="text-gray-500 capitalize">{key.replace(/([A-Z])/g, ' $1')}:</span>
                            <span className="text-gray-700">{booking.paymentInfo.paymentDetails[key]}</span>
                          </div>
                        ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 text-sm italic">No payment information available</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AllBookings;