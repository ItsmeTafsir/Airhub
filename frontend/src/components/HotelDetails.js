import React, { useEffect, useState, useCallback } from "react";
import { useParams } from "react-router-dom";
import SummaryApi from "../common";
import countryCityList from "../helpers/countryCityList";
import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  Users,
  Calendar,
  Star,
  CheckCircle,
} from "lucide-react";
import ReviewAndRatings from "./ReviewAndRatings";
import MapDisplay from "./MapDisplay";
import { useSelector } from "react-redux";
import BookingPopUp from "./BookingPopUp";

const HotelDetails = () => {
  const user = useSelector((state) => state?.user?.user);
  const { id } = useParams();

  // core state
  const [hotel, setHotel] = useState(null);
  const [allHotels, setAllHotels] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);

  // reviews state for rating calculation
  const [reviews, setReviews] = useState([]);

  const [showBooking, setShowBooking] = useState(false);

  // when Book Now is clicked
  const handleBookNow = () => setShowBooking(true);

  const formatDate = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // Function to get map URL for hotel's location
  const getMapUrl = (country, city) => {
    const countryData = countryCityList.find(
      (c) => c.label.toLowerCase() === country?.toLowerCase()
    );

    if (countryData) {
      const cityData = countryData.cities.find(
        (c) => c.label.toLowerCase() === city?.toLowerCase()
      );
      return cityData?.mapUrl;
    }

    // Fallback: create a generic Google Maps embed URL
    if (city && country) {
      const query = encodeURIComponent(`${city}, ${country}`);
      return `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d50000!2d0!3d0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s${query}!5e0!3m2!1sen!2sbd!4v1754810170271!5m2!1sen!2sbd`;
    }

    return null;
  };

  // Callback to fetch reviews and update local state
  const fetchReviews = useCallback(async () => {
    if (!id) return;
    try {
      const res = await fetch(SummaryApi.getReviewsByHotel.url, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ hotelId: id }),
      });
      const json = await res.json();
      const reviewsData = json?.data || [];
      setReviews(reviewsData);
      return reviewsData;
    } catch (err) {
      console.error("Error fetching reviews:", err);
      return [];
    }
  }, [id]);

  useEffect(() => {
    const fetchHotels = async () => {
      setLoading(true);
      try {
        const response = await fetch(SummaryApi.allHotels.url);
        const data = await response.json();
        const hotels = data?.data || [];
        setAllHotels(hotels);

        const foundHotel = hotels.find((h) => h._id === id) || null;
        setHotel(foundHotel);

        // Fetch reviews separately to get the most up-to-date data
        await fetchReviews();

        // suggestions: same city & exclude current, fallback top-rated
        const sameCity = hotels
          .filter((h) => h._id !== id && h.city === foundHotel?.city)
          .slice(0, 4);
        if (sameCity.length > 0) {
          setSuggestions(sameCity);
        } else {
          const topRated = hotels
            .filter((h) => h._id !== id)
            .sort((a, b) => (b.ratingAverage || 0) - (a.ratingAverage || 0))
            .slice(0, 4);
          setSuggestions(topRated);
        }
      } catch (err) {
        console.error("Error fetching hotels:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchHotels();
  }, [id, fetchReviews]);

  // Callback for when reviews change in ReviewAndRatings component
  const handleReviewsUpdate = useCallback(async () => {
    await fetchReviews();
  }, [fetchReviews]);

  // helper to render star icons for rating
  const renderStars = (rating = 0, max = 5) => {
    const whole = Math.floor(rating);
    return (
      <div className="flex items-center space-x-1">
        {[...Array(max)].map((_, i) => (
          <Star
            key={i}
            size={16}
            className={i < whole ? "text-yellow-400" : "text-gray-300"}
          />
        ))}
        <span className="text-sm text-gray-700 ml-2 font-semibold">
          {rating?.toFixed(1)}
        </span>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 flex items-center justify-center">
        <div className="bg-white rounded-xl shadow-lg p-8 flex items-center space-x-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
          <p className="text-green-800 font-medium">Loading hotel details...</p>
        </div>
      </div>
    );
  }

  if (!hotel) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 flex items-center justify-center">
        <div className="bg-white rounded-xl shadow-lg p-12 text-center">
          <div className="text-6xl text-green-200 mb-4">🏨</div>
          <h2 className="text-2xl font-bold text-green-800 mb-2">
            Hotel Not Found
          </h2>
          <p className="text-green-600">
            The hotel you're looking for doesn't exist.
          </p>
        </div>
      </div>
    );
  }

  // compute aggregated rating from current reviews
  const computedAverage =
    reviews.length > 0
      ? reviews.reduce((s, r) => s + (r.rating || 0), 0) / reviews.length
      : hotel.ratingAverage || 0;

  // Get map URL for the hotel's location
  const mapUrl = getMapUrl(hotel.country, hotel.city);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 pb-12">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header Section */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8">
          {/* Image Gallery */}
          <div className="relative h-96 lg:h-[500px]">
            <img
              src={
                hotel.images?.[selectedImage] ||
                "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=500&fit=crop"
              }
              alt={hotel.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>

            {hotel.status !== "active" || !hotel.available ? (
              <div className="absolute top-3 right-3 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                Not Available
              </div>
            ) : (
              <div className="absolute top-3 right-3 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                Available
              </div>
            )}

            {hotel.images && hotel.images.length > 1 && (
              <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2">
                <div className="flex space-x-2">
                  {hotel.images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`w-3 h-3 rounded-full transition-all ${
                        selectedImage === index
                          ? "bg-white scale-125"
                          : "bg-white/60 hover:bg-white/80"
                      }`}
                      aria-label={`Show image ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Hotel Info */}
          <div className="p-8 lg:p-12">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-8">
              <div className="flex-1">
                <h1 className="text-4xl lg:text-5xl font-bold text-green-800 mb-4 leading-tight">
                  {hotel.name}
                </h1>
                <div className="flex items-center space-x-4 mb-6">
                  <div className="flex items-center text-green-700">
                    <MapPin size={20} className="mr-2" />
                    <span className="text-lg font-medium">
                      {hotel.city}, {hotel.country}
                    </span>
                  </div>

                  <div className="flex items-center bg-green-100 px-3 py-1 rounded-full">
                    <Star size={16} className="text-yellow-500 mr-1" />
                    <span className="text-green-800 font-semibold">
                      {computedAverage.toFixed(1)}
                    </span>
                    <span className="text-green-600 text-sm ml-1">
                      ({reviews.length} reviews)
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:text-right">
                <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-4 rounded-2xl shadow-lg">
                  <div className="text-3xl lg:text-4xl font-bold">
                    ${hotel.pricePerNight}
                  </div>
                  <div className="text-green-100">per night</div>
                </div>
              </div>
            </div>

            <p className="text-gray-700 text-lg leading-relaxed mb-8">
              {hotel.description}
            </p>
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Room Details & Availability */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-green-800 mb-6">
                Room Details
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-green-50 rounded-xl p-6">
                  <div className="flex items-center mb-3">
                    <div className="bg-green-500 p-2 rounded-lg mr-3">
                      <Users size={20} className="text-white" />
                    </div>
                    <h4 className="font-semibold text-green-800">Capacity</h4>
                  </div>
                  <p className="text-green-700">
                    Up to {hotel.maxGuests} guests
                  </p>
                </div>

                <div className="bg-green-50 rounded-xl p-6">
                  <div className="flex items-center mb-3">
                    <div className="bg-green-500 p-2 rounded-lg mr-3">
                      <Calendar size={20} className="text-white" />
                    </div>
                    <h4 className="font-semibold text-green-800">Room Type</h4>
                  </div>
                  <p className="text-green-700">{hotel.roomType}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-green-800 mb-6">
                Availability
              </h3>
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-green-700 font-medium">
                    Available From:
                  </span>
                  <span className="text-green-800 font-semibold">
                    {formatDate(hotel.availabilityFrom)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-green-700 font-medium">
                    Available Until:
                  </span>
                  <span className="text-green-800 font-semibold">
                    {formatDate(hotel.availabilityTo)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Contact & Book */}
          <div className="space-y-8">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-green-800 mb-6">
                Contact Information
              </h3>
              <div className="space-y-4">
                <div className="flex items-center p-4 bg-green-50 rounded-xl">
                  <div className="bg-green-500 p-3 rounded-lg mr-4">
                    <Phone size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="text-green-800 font-semibold">Phone</p>
                    <p className="text-green-700">{hotel.contactPhone}</p>
                  </div>
                </div>

                <div className="flex items-center p-4 bg-green-50 rounded-xl">
                  <div className="bg-green-500 p-3 rounded-lg mr-4">
                    <Mail size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="text-green-800 font-semibold">Email</p>
                    <p className="text-green-700 break-all">
                      {hotel.contactEmail}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {hotel.status === "active" && hotel.available && (
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <button
                  onClick={handleBookNow}
                  className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  Book Now
                </button>
                <p className="text-center text-green-600 text-sm mt-4">
                  Free cancellation • Best price guarantee
                </p>

                {showBooking && (
                  <BookingPopUp
                    hotel={{
                      hotelId: hotel._id,
                      hotelName: hotel.name,
                      roomType: hotel.roomType,
                      pricePerNight: hotel.pricePerNight,
                      availabilityFrom: hotel.availabilityFrom,
                      availabilityTo: hotel.availabilityTo,
                      maxGuests: hotel.maxGuests,
                    }}
                    user={{
                      userId: user?._id,
                      userName: user?.name || "",
                      email: user?.email || "",
                    }}
                    onClose={() => setShowBooking(false)}
                  />
                )}
              </div>
            )}
          </div>
        </div>
        {/* Location Map Section */}
        <MapDisplay hotel={hotel} />

        {/* Reviews (managed inside ReviewAndRatings) */}
        <ReviewAndRatings
          hotelId={hotel._id}
          currentUserId={user?._id}
          currentUserName={user?.name || "User"}
          onReviewsUpdate={handleReviewsUpdate}
        />

        {/* Suggestions / Related Hotels */}
        <div className="mt-12">
          <h3 className="text-2xl font-bold text-green-800 mb-4">
            You might also like
          </h3>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {suggestions.map((s) => (
              <Link
                to={`/hotels/${s._id}`}
                key={s._id}
                className="min-w-[260px] bg-white rounded-2xl shadow p-4 hover:shadow-xl transition"
                onClick={() => {
                  // reset image index and smoothly scroll to top of details when navigating
                  setSelectedImage(0);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                <img
                  src={
                    s.images?.[0] ||
                    "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&h=300&fit=crop"
                  }
                  alt={s.name}
                  className="h-36 w-full object-cover rounded-lg mb-3"
                />
                <div className="flex items-center justify-between mb-1">
                  <div>
                    <div className="font-semibold text-green-800">{s.name}</div>
                    <div className="text-sm text-green-600">{s.city}</div>
                  </div>
                  <div className="text-lg font-bold text-green-700">
                    ${s.pricePerNight}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-600">{s.roomType}</div>
                  <div className="text-sm text-gray-500">
                    {s.ratingAverage || "—"} ★
                  </div>
                </div>
              </Link>
            ))}

            {suggestions.length === 0 && (
              <div className="text-gray-500">No suggestions available</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelDetails;
