import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { MapPin, Star, X, Users } from "lucide-react";
import SummaryApi from "../common";

const SearchPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const URLSearch = new URLSearchParams(location?.search);
  const searchQuery = URLSearch.get("q") || "";

  // Search and filter states
  const [searchTerm, setSearchTerm] = useState(searchQuery);
  const [allHotels, setAllHotels] = useState([]);
  const [filteredHotels, setFilteredHotels] = useState([]);
  const [filters, setFilters] = useState({
    location: "",
    priceRange: [0, 1000],
    rating: 0,
    roomType: "",
    amenities: [],
    guests: 1,
    availability: "all",
  });

  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState("relevance");
  const [loading, setLoading] = useState(true);

  // Room type options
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

  // Fetch hotels from backend
  const fetchAllHotels = async () => {
    try {
      setLoading(true);
      const response = await fetch(SummaryApi.allHotels.url);
      const dataResponse = await response.json();

      if (dataResponse?.success && dataResponse?.data) {
        setAllHotels(dataResponse.data);
      } else {
        console.error("Failed to fetch hotels:", dataResponse?.message);
        setAllHotels([]);
      }
    } catch (error) {
      console.error("Error fetching hotels:", error);
      setAllHotels([]);
    } finally {
      setLoading(false);
    }
  };

  // Initial fetch
  useEffect(() => {
    fetchAllHotels();
  }, []);

  // Update search term when URL changes
  useEffect(() => {
    setSearchTerm(searchQuery);
  }, [searchQuery]);

  // Apply filters and search
  useEffect(() => {
    let filtered = [...allHotels];

    // Search term filter
    if (searchTerm) {
      filtered = filtered.filter(
        (hotel) =>
          hotel.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          hotel.city?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          hotel.country?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          hotel.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Location filter
    if (filters.location) {
      filtered = filtered.filter(
        (hotel) =>
          hotel.city?.toLowerCase().includes(filters.location.toLowerCase()) ||
          hotel.country?.toLowerCase().includes(filters.location.toLowerCase())
      );
    }

    // Price range filter
    filtered = filtered.filter((hotel) => {
      const price = hotel.pricePerNight || 0;
      return price >= filters.priceRange[0] && price <= filters.priceRange[1];
    });

    // Rating filter
    if (filters.rating > 0) {
      filtered = filtered.filter(
        (hotel) => (hotel.ratingAverage || 0) >= filters.rating
      );
    }

    // Room type filter
    if (filters.roomType) {
      filtered = filtered.filter(
        (hotel) => hotel.roomType === filters.roomType
      );
    }
    // Guests filter
    if (filters.guests > 0) {
      filtered = filtered.filter(
        (hotel) => (hotel.maxGuests || 0) >= filters.guests
      );
    }

    // Availability filter
    if (filters.availability === "available") {
      filtered = filtered.filter(
        (hotel) => hotel.available && hotel.status === "active"
      );
    }

    // Sort results
    switch (sortBy) {
      case "price-low":
        filtered.sort(
          (a, b) => (a.pricePerNight || 0) - (b.pricePerNight || 0)
        );
        break;
      case "price-high":
        filtered.sort(
          (a, b) => (b.pricePerNight || 0) - (a.pricePerNight || 0)
        );
        break;
      case "rating":
        filtered.sort(
          (a, b) => (b.ratingAverage || 0) - (a.ratingAverage || 0)
        );
        break;

      case "name":
        filtered.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
        break;
      default:
        // relevance - keep original order
        break;
    }

    setFilteredHotels(filtered);
  }, [searchTerm, filters, sortBy, allHotels]);

  // Handle filter changes
  const updateFilter = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const clearFilters = () => {
    setFilters({
      location: "",
      priceRange: [0, 1000],
      rating: 0,
      roomType: "",
      amenities: [],
      guests: 1,
      availability: "all",
    });
  };

  const renderStars = (rating) => {
    const numRating = rating || 0;
    return (
      <div className="flex items-center">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={16}
            className={
              i < Math.floor(numRating)
                ? "fill-yellow-400 text-yellow-400"
                : "text-gray-300"
            }
          />
        ))}
        <span className="ml-1 text-sm text-gray-600">({numRating})</span>
      </div>
    );
  };

  const HotelCard = ({ hotel }) => (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative">
        {hotel.images && hotel.images.length > 0 ? (
          <img
            src={hotel.images[0]}
            alt={hotel.name}
            className="w-full h-48 object-cover"
            onError={(e) => {
              e.target.src =
                "https://via.placeholder.com/400x200?text=Hotel+Image";
            }}
          />
        ) : (
          <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
            <span className="text-gray-500">No image available</span>
          </div>
        )}
        {hotel.status !== "active" || !hotel.available ? (
          <div className="absolute top-3 right-3 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium">
            Not Available
          </div>
        ) : (
          <div className="absolute top-3 right-3 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium">
            Available
          </div>
        )}
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-800">
            {hotel.name || "Unnamed Hotel"}
          </h3>
          <div className="text-right">
            <div className="text-2xl font-bold text-emerald-600">
              ${hotel.pricePerNight || 0}
            </div>
            <div className="text-sm text-gray-500">per night</div>
          </div>
        </div>

        <div className="flex items-center text-gray-600 mb-2">
          <MapPin size={16} className="mr-1" />
          <span className="text-sm">
            {hotel.city || "Unknown"}, {hotel.country || "Unknown"}
          </span>
        </div>

        <div className="flex items-center justify-between mb-3">
          {renderStars(hotel.ratingAverage)}

          <span className="text-sm text-gray-500">
            {hotel.reviewCount || 0} reviews
          </span>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {hotel.description || "No description available"}
        </p>

        <div className="flex gap-2">
          <button
            onClick={() => navigate(`/hotels/${hotel._id}`)}
            className="flex-1 bg-emerald-600 hover:bg-emerald-700 w-full text-white py-2 px-4 rounded-lg font-medium transition-colors"
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-6">
        <div className="flex gap-6">
          {/* Filters Sidebar */}
          <div
            className={`${
              showFilters ? "block" : "hidden"
            } lg:block w-full lg:w-80 bg-white rounded-xl shadow-lg p-6 h-fit sticky top-32`}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-800">Filters</h3>
              <button
                onClick={clearFilters}
                className="text-emerald-600 hover:text-emerald-700 text-sm font-medium"
              >
                Clear All
              </button>
            </div>

            <div className="space-y-6">
              {/* Location */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Location
                </label>
                <div className="relative">
                  <MapPin
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                    size={16}
                  />
                  <input
                    type="text"
                    value={filters.location}
                    onChange={(e) => updateFilter("location", e.target.value)}
                    placeholder="Enter city or country"
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              {/* Price Range */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Price Range (${filters.priceRange[0]} - $
                  {filters.priceRange[1]})
                </label>
                <div className="flex gap-2 items-center">
                  <input
                    type="number"
                    value={filters.priceRange[0]}
                    onChange={(e) =>
                      updateFilter("priceRange", [
                        parseInt(e.target.value) || 0,
                        filters.priceRange[1],
                      ])
                    }
                    className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
                    min="0"
                  />
                  <span>-</span>
                  <input
                    type="number"
                    value={filters.priceRange[1]}
                    onChange={(e) =>
                      updateFilter("priceRange", [
                        filters.priceRange[0],
                        parseInt(e.target.value) || 1000,
                      ])
                    }
                    className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
                    min="0"
                  />
                </div>
                <input
                  type="range"
                  min="0"
                  max="1000"
                  value={filters.priceRange[1]}
                  onChange={(e) =>
                    updateFilter("priceRange", [
                      filters.priceRange[0],
                      parseInt(e.target.value),
                    ])
                  }
                  className="w-full mt-2 accent-green-500"
                />
              </div>

              {/* Rating */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Minimum Rating
                </label>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <button
                      key={rating}
                      type="button"
                      onClick={() =>
                        updateFilter(
                          "rating",
                          rating === filters.rating ? 0 : rating
                        )
                      }
                      className={`p-1 transition-colors ${
                        rating <= filters.rating
                          ? "text-yellow-400"
                          : "text-gray-300"
                      }`}
                    >
                      <Star
                        size={20}
                        className={
                          rating <= filters.rating ? "fill-current" : ""
                        }
                      />
                    </button>
                  ))}
                  <span className="ml-2 text-sm text-gray-600">
                    {filters.rating > 0 ? `${filters.rating}+` : "Any"}
                  </span>
                </div>
              </div>

              {/* Room Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Room Type
                </label>
                <select
                  value={filters.roomType}
                  onChange={(e) => updateFilter("roomType", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-emerald-500"
                >
                  <option value="">Any Room Type</option>
                  {roomTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              {/* Guests */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Guests
                </label>
                <div className="flex items-center gap-3">
                  <Users size={16} className="text-gray-400" />
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={filters.guests}
                    onChange={(e) =>
                      updateFilter("guests", parseInt(e.target.value) || 1)
                    }
                    className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
                  />
                  <span className="text-sm text-gray-600">guests</span>
                </div>
              </div>

              {/* Availability */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Availability
                </label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => updateFilter("availability", "all")}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      filters.availability === "all"
                        ? "bg-emerald-600 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    All
                  </button>
                  <button
                    type="button"
                    onClick={() => updateFilter("availability", "available")}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      filters.availability === "available"
                        ? "bg-emerald-600 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    Available Only
                  </button>
                </div>
              </div>
            </div>

            {/* Mobile Close Button */}
            <div className="lg:hidden mt-6">
              <button
                onClick={() => setShowFilters(false)}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <X size={18} />
                Close Filters
              </button>
            </div>
          </div>

          {/* Results */}
          <div className="flex-1">
            {/* Results Header */}
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">
                  {searchTerm ? `Results for "${searchTerm}"` : "All Hotels"}
                </h2>
                <p className="text-gray-600">
                  {loading
                    ? "Loading..."
                    : `${filteredHotels.length} hotels found`}
                </p>
              </div>

              {/* Sort Dropdown */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-emerald-500"
              >
                <option value="relevance">Sort by Relevance</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="name">Name A-Z</option>
              </select>
            </div>

            {/* Loading State */}
            {loading && (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-xl shadow-lg overflow-hidden animate-pulse"
                  >
                    <div className="w-full h-48 bg-gray-200"></div>
                    <div className="p-6">
                      <div className="h-6 bg-gray-200 rounded mb-2"></div>
                      <div className="h-4 bg-gray-200 rounded mb-2"></div>
                      <div className="h-4 bg-gray-200 rounded mb-4"></div>
                      <div className="h-10 bg-gray-200 rounded"></div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* No Results */}
            {!loading && filteredHotels.length === 0 && (
              <div className="text-center py-12">
                <div className="text-6xl text-gray-300 mb-4">🏨</div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  No hotels found
                </h3>
                <p className="text-gray-500 mb-4">
                  Try adjusting your search criteria or filters to find more
                  results.
                </p>
                <button
                  onClick={clearFilters}
                  className="px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}

            {/* Results Grid */}
            {!loading && filteredHotels.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredHotels.map((hotel) => (
                  <HotelCard key={hotel._id} hotel={hotel} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchPage;
