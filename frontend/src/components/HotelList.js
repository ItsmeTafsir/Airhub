import React, { useEffect, useState } from "react";
import SummaryApi from "../common";
import { Link } from "react-router-dom";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaStar,
  FaWifi,
  FaCar,
  FaSwimmingPool,
  FaConciergeBell,
} from "react-icons/fa";

const HotelList = () => {
  const [allHotels, setAllHotels] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAllHotels = async () => {
    try {
      const response = await fetch(SummaryApi.allHotels.url);
      const dataResponse = await response.json();
      setAllHotels(dataResponse?.data || []);
    } catch (error) {
      console.error("Error fetching hotels:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllHotels();
  }, []);

  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const getAmenityIcon = (amenity) => {
    switch (amenity) {
      case "wifi":
        return <FaWifi className="w-3 h-3" />;
      case "parking":
        return <FaCar className="w-3 h-3" />;
      case "pool":
        return <FaSwimmingPool className="w-3 h-3" />;
      case "concierge":
        return <FaConciergeBell className="w-3 h-3" />;
      default:
        return null;
    }
  };

  if (loading) {
    return (
      <section className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
        <div className="container mx-auto px-6 py-16">
          <div className="flex flex-col items-center justify-center space-y-8">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-green-200 border-t-green-500 rounded-full animate-spin"></div>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-semibold text-green-700 mb-2">
                Finding Amazing Hotels
              </h3>
              <p className="text-green-600">
                Please wait while we load the best accommodations for you...
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      <div className="container mx-auto px-6 py-16">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-block p-3 bg-green-100 rounded-full mb-6">
            <FaConciergeBell className="w-8 h-8 text-green-600" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-green-800 mb-4">
            Discover Your Perfect Stay
          </h1>
          <p className="text-lg text-green-600 max-w-2xl mx-auto leading-relaxed">
            Explore our curated collection of premium hotels and resorts, each
            offering unique experiences and exceptional hospitality.
          </p>
          <div className="mt-6 w-24 h-1 bg-gradient-to-r from-green-400 to-emerald-500 mx-auto rounded-full"></div>
        </div>

        {allHotels.length === 0 ? (
          <div className="text-center py-16">
            <div className="inline-block p-4 bg-green-100 rounded-full mb-6">
              <FaMapMarkerAlt className="w-12 h-12 text-green-500" />
            </div>
            <h3 className="text-2xl font-semibold text-green-700 mb-4">
              No Hotels Available
            </h3>
            <p className="text-green-600">
              We're currently updating our listings. Please check back soon!
            </p>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {allHotels.map((hotel) => (
              <Link
                to={`/hotels/${hotel._id}`}
                key={hotel._id}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-green-100 hover:border-green-200 transform hover:-translate-y-1"
              >
                {/* Image Section */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={
                      hotel.images?.[0] ||
                      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&h=300&fit=crop"
                    }
                    alt={hotel.name}
                    className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  {/* Status Badge */}
                  <div className="absolute top-4 right-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm ${
                        hotel.status === "active"
                          ? "bg-green-100/90 text-green-700 border border-green-200"
                          : "bg-gray-100/90 text-gray-600 border border-gray-200"
                      }`}
                    >
                      {hotel.status === "active" ? "Available" : "Unavailable"}
                    </span>
                  </div>

                  {/* Price Badge */}
                  <div className="absolute bottom-4 left-4">
                    <div className="bg-white/95 backdrop-blur-sm rounded-lg px-3 py-2 shadow-md">
                      <span className="text-2xl font-bold text-green-700">
                        ${hotel.pricePerNight}
                      </span>
                      <span className="text-sm text-gray-500 ml-1">
                        / night
                      </span>
                    </div>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6 space-y-4">
                  {/* Hotel Name & Room Type */}
                  <div>
                    <h3 className="text-xl font-bold text-green-800 mb-1 group-hover:text-green-600 transition-colors">
                      {hotel.name}
                    </h3>
                    <span className="inline-block px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full font-medium">
                      {hotel.roomType}
                    </span>
                  </div>

                  {/* Location */}
                  <div className="flex items-center text-gray-600 group-hover:text-gray-700 transition-colors">
                    <FaMapMarkerAlt className="text-green-500 mr-2 flex-shrink-0" />
                    <span className="font-medium">
                      {hotel.city}, {hotel.country}
                    </span>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <FaStar
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(hotel.ratingAverage)
                              ? "text-yellow-400"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm font-semibold text-gray-700">
                      {hotel.ratingAverage}
                    </span>
                    <span className="text-sm text-gray-500">
                      ({hotel.totalReviews} reviews)
                    </span>
                  </div>

                  {/* Amenities */}
                  {hotel.amenities && (
                    <div className="flex items-center space-x-3">
                      {hotel.amenities.map((amenity, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-center w-8 h-8 bg-green-50 text-green-600 rounded-full border border-green-100"
                          title={amenity}
                        >
                          {getAmenityIcon(amenity)}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Availability */}
                  <div className="bg-green-50 rounded-lg p-3 border border-green-100">
                    <p className="text-sm font-medium text-green-700 mb-1">
                      Availability
                    </p>
                    <p className="text-sm text-green-600">
                      {formatDate(hotel.availabilityFrom)} -{" "}
                      {formatDate(hotel.availabilityTo)}
                    </p>
                  </div>

                  {/* Contact Information */}
                  <div className="space-y-2 pt-2 border-t border-green-100">
                    <div className="flex items-center text-sm text-gray-600 hover:text-green-600 transition-colors">
                      <FaPhoneAlt className="text-green-500 mr-3 w-4 h-4" />
                      <a
                        href={`tel:${hotel.contactPhone}`}
                        className="hover:underline"
                      >
                        {hotel.contactPhone}
                      </a>
                    </div>
                    <div className="flex items-center text-sm text-gray-600 hover:text-green-600 transition-colors">
                      <FaEnvelope className="text-green-500 mr-3 w-4 h-4" />
                      <a
                        href={`mailto:${hotel.contactEmail}`}
                        className="hover:underline"
                      >
                        {hotel.contactEmail}
                      </a>
                    </div>
                  </div>

                  {/* Action Button */}
                  <button className="w-full mt-4 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg">
                    View Details
                  </button>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default HotelList;
