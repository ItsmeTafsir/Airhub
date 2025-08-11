import React, { useEffect, useState } from "react";
import SummaryApi from "../common";
import UploadHotel from "../components/UploadHotel";
import AdminHotelCard from "../components/AdminHotelCard";

const AllHotels = () => {
  const [openUploadHotel, setOpenUploadHotel] = useState(false);
  const [allHotels, setAllHotels] = useState([]);

  const fetchAllHotels = async () => {
    try {
      const response = await fetch(SummaryApi.allHotels.url);
      const dataResponse = await response.json();

      setAllHotels(dataResponse?.data || []);
    } catch (error) {
      console.error("Error fetching hotels:", error);
    }
  };

  useEffect(() => {
    fetchAllHotels();
  }, []);

  return (
    <div className="min-h-[calc(100vh-120px)] bg-green-50 p-6">
      <div className="bg-white flex justify-between items-center rounded-lg shadow-md border border-green-200 py-3 px-6 mb-6">
        <h2 className="text-xl font-bold text-green-900">All Hotels</h2>
        <button
          className="border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white transition-all py-2 px-5 rounded-full font-semibold select-none"
          onClick={() => setOpenUploadHotel(true)}
        >
          Upload Hotel
        </button>
      </div>

      <div
        className="flex flex-wrap gap-6 overflow-y-auto max-h-[calc(100vh-200px)]"
        style={{ scrollbarWidth: "thin" }}
      >
        {allHotels.length === 0 ? (
          <p className="text-green-700 font-medium w-full text-center py-10">
            No hotels found.
          </p>
        ) : (
          allHotels.map((hotel, index) => (
            <AdminHotelCard
              key={`${index}-allHotel`}
              data={hotel}
              fetchData={fetchAllHotels}
            />
          ))
        )}
      </div>

      {openUploadHotel && (
        <UploadHotel onClose={() => setOpenUploadHotel(false)} fetchData={fetchAllHotels} />
      )}
    </div>
  );
};

export default AllHotels;
