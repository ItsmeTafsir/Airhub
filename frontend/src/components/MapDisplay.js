import React from "react";
import { MapPin, Navigation } from "lucide-react";
import countryCityList from "../helpers/countryCityList";

const MapDisplay = ({ hotel }) => {
  // Function to get map URL for hotel's location
  const getMapUrl = (country, city) => {
    const countryData = countryCityList.find(
      c => c.label.toLowerCase() === country?.toLowerCase()
    );
    
    if (countryData) {
      const cityData = countryData.cities.find(
        c => c.label.toLowerCase() === city?.toLowerCase()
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

  // Don't render if hotel data is not available
  if (!hotel) {
    return null;
  }

  // Get map URL for the hotel's location
  const mapUrl = getMapUrl(hotel.country, hotel.city);

  // Don't render if no map URL is available
  if (!mapUrl) {
    return null;
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <div className="flex items-center mb-6">
        <div className="bg-green-500 p-3 rounded-lg mr-4">
          <Navigation size={24} className="text-white" />
        </div>
        <h3 className="text-2xl font-bold text-green-800">Location</h3>
      </div>
      
      <div className="mb-4">
        <div className="flex items-center text-green-700 mb-2">
          <MapPin size={18} className="mr-2" />
          <span className="font-medium">{hotel.city}, {hotel.country}</span>
        </div>
        <p className="text-gray-600 text-sm">
          Explore the area and nearby attractions
        </p>
      </div>

      <div className="rounded-xl overflow-hidden shadow-md border border-gray-200">
        <iframe
          src={mapUrl}
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title={`Map of ${hotel.city}, ${hotel.country}`}
          className="w-full"
        />
      </div>

      <div className="mt-4 p-4 bg-green-50 rounded-lg">
        <div className="flex items-center justify-between text-sm">
          <span className="text-green-700">
            📍 Perfect location in {hotel.city}
          </span>
          <a
            href={`https://www.google.com/maps/search/${encodeURIComponent(hotel.city + ', ' + hotel.country)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-green-600 hover:text-green-800 font-medium underline"
          >
            View in Google Maps →
          </a>
        </div>
      </div>
    </div>
  );
};

export default MapDisplay;