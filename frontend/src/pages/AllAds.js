import React, { useState, useEffect } from "react";
import SummaryApi from "../common";
import imageTobase64 from "../helpers/imageTobase64";

const AllAds = () => {
  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    id: null,
    name: "",
    imageFile: null,
    imageBase64: ""
  });
  const [saving, setSaving] = useState(false);
  const [imagePreviewMode, setImagePreviewMode] = useState(false);

  // Fetch all ads
  const fetchAllAds = async () => {
    setLoading(true);
    try {
      const response = await fetch(SummaryApi.getAds.url, {
        credentials: "include",
      });
      const dataResponse = await response.json();
      setAds(dataResponse?.data || []);
    } catch (error) {
      console.error("Error fetching Ads:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllAds();
  }, []);

  // Handle image upload + convert to base64
  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please select a valid image file');
      return;
    }

    // Validate file size (5MB max)
    if (file.size > 5 * 1024 * 1024) {
      alert('File size should be less than 5MB');
      return;
    }

    const base64 = await imageTobase64(file);
    setForm((prev) => ({ ...prev, imageFile: file, imageBase64: base64 }));
  };

  // Handle input change
  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // Remove current image
  const handleRemoveImage = () => {
    setForm((prev) => ({ ...prev, imageFile: null, imageBase64: "" }));
    
    // Clear the file input field
    const fileInput = document.querySelector('input[type="file"]');
    if (fileInput) {
      fileInput.value = '';
    }
  };

  // Create or Update ad
  const handleSave = async () => {
    if (!form.name.trim()) {
      alert("Please enter a name for the ad");
      return;
    }

    if (!form.imageBase64) {
      alert("Please select an image");
      return;
    }

    setSaving(true);

    const payload = {
      name: form.name.trim(),
      image: form.imageBase64,
    };

    if (form.id) {
      payload.id = form.id;
    }

    try {
      const url = form.id ? SummaryApi.updateAd.url : SummaryApi.createAd.url;
      const method = form.id ? SummaryApi.updateAd.method : SummaryApi.createAd.method;

      const res = await fetch(url, {
        method,
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (data.success) {
        alert(data.message || `Ad ${form.id ? 'updated' : 'created'} successfully!`);
        resetForm();
        fetchAllAds();
      } else {
        alert(data.message || "Something went wrong");
      }
    } catch (err) {
      alert("Error: " + err.message);
    } finally {
      setSaving(false);
    }
  };

  // Reset form
  const resetForm = () => {
    setForm({ id: null, name: "", imageFile: null, imageBase64: "" });
    setImagePreviewMode(false);
    
    // Clear the file input field
    const fileInput = document.querySelector('input[type="file"]');
    if (fileInput) {
      fileInput.value = '';
    }
  };

  // Delete ad
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this ad?")) return;

    try {
      const res = await fetch(SummaryApi.deleteAd.url, {
        method: SummaryApi.deleteAd.method,
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });

      const data = await res.json();

      if (data.success) {
        alert(data.message || "Ad deleted successfully!");
        fetchAllAds();
      } else {
        alert(data.message || "Failed to delete");
      }
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  // Fill form to edit
  const handleEdit = (ad) => {
    setForm({
      id: ad._id,
      name: ad.name,
      imageFile: null,
      imageBase64: ad.image,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Toggle image preview
  const toggleImagePreview = () => {
    setImagePreviewMode(!imagePreviewMode);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-green-800 mb-2">Ad Management</h1>
          <p className="text-green-600 text-lg">Create, edit, and manage your advertisements</p>
        </div>

        {/* Form */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="bg-white rounded-2xl shadow-xl border border-green-100 overflow-hidden">
            {/* Form Header */}
            <div className="bg-gradient-to-r from-green-600 to-emerald-600 px-8 py-6">
              <h2 className="text-2xl font-bold text-white flex items-center">
                <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                        d={form.id ? "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" : "M12 4v16m8-8H4"}/>
                </svg>
                {form.id ? "Update Advertisement" : "Create New Advertisement"}
              </h2>
            </div>

            {/* Form Body */}
            <div className="p-8 space-y-6">
              {/* Name Input */}
              <div>
                <label className="block text-sm font-semibold text-green-800 mb-2">
                  Advertisement Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter advertisement name"
                  className="w-full px-4 py-3 border-2 border-green-200 rounded-lg focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-200 text-gray-700"
                />
              </div>

              {/* Image Upload */}
              <div>
                <label className="block text-sm font-semibold text-green-800 mb-2">
                  Advertisement Image *
                </label>
                <div className="border-2 border-dashed border-green-300 rounded-lg p-6 hover:border-green-400 transition-colors">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="w-full text-sm text-green-700 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-medium file:bg-green-100 file:text-green-700 hover:file:bg-green-200 file:cursor-pointer cursor-pointer"
                  />
                  <p className="text-xs text-green-600 mt-2">Supported formats: JPG, PNG, GIF (Max: 5MB)</p>
                </div>
              </div>

              {/* Image Preview */}
              {form.imageBase64 && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-semibold text-green-800">Image Preview</label>
                    <div className="flex space-x-2">
                      <button
                        type="button"
                        onClick={toggleImagePreview}
                        className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm hover:bg-green-200 transition-colors"
                      >
                        {imagePreviewMode ? 'Show Thumbnail' : 'Full Preview'}
                      </button>
                      <button
                        type="button"
                        onClick={handleRemoveImage}
                        className="px-3 py-1 bg-red-100 text-red-600 rounded-full text-sm hover:bg-red-200 transition-colors flex items-center space-x-1"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                        </svg>
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                  <div className={`bg-gray-50 rounded-lg p-4 ${imagePreviewMode ? '' : 'max-w-xs mx-auto'}`}>
                    <img
                      src={form.imageBase64}
                      alt="Preview"
                      className={`rounded-lg shadow-md ${
                        imagePreviewMode 
                          ? 'w-full max-h-96 object-contain' 
                          : 'w-full h-32 object-cover'
                      }`}
                    />
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <button
                  onClick={handleSave}
                  disabled={saving || !form.name.trim() || !form.imageBase64}
                  className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-green-700 hover:to-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  {saving ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Saving...</span>
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/>
                      </svg>
                      <span>{form.id ? "Update Advertisement" : "Create Advertisement"}</span>
                    </>
                  )}
                </button>

                {/* Always show cancel button when form has any data */}
                {(form.name.trim() || form.imageBase64) && (
                  <button
                    onClick={resetForm}
                    className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-all duration-200 flex items-center justify-center space-x-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/>
                    </svg>
                    <span>Cancel</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Ads Grid */}
        <div>
          <h3 className="text-2xl font-bold text-green-800 mb-6 text-center">All Advertisements</h3>
          
          {loading ? (
            <div className="flex justify-center items-center py-16">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
              <span className="ml-4 text-green-700 text-lg">Loading advertisements...</span>
            </div>
          ) : ads.length === 0 ? (
            <div className="text-center py-16">
              <svg className="w-24 h-24 mx-auto text-green-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>
              </svg>
              <p className="text-xl text-green-600 font-medium">No advertisements found</p>
              <p className="text-green-500 mt-2">Create your first advertisement using the form above</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {ads.map((ad) => (
                <div
                  key={ad._id}
                  className="bg-white rounded-xl shadow-lg border border-green-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="relative">
                    <img
                      src={ad.image}
                      alt={ad.name}
                      className="w-full h-48 object-cover"
                      onError={(e) => {
                        e.target.src = "https://via.placeholder.com/400x200?text=No+Image";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  
                  <div className="p-4">
                    <h3 className="font-bold text-lg text-green-800 mb-3 line-clamp-2">{ad.name}</h3>
                    
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(ad)}
                        className="flex-1 bg-blue-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-600 transition-colors duration-200 flex items-center justify-center space-x-2"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                        </svg>
                        <span>Edit</span>
                      </button>
                      <button
                        onClick={() => handleDelete(ad._id)}
                        className="flex-1 bg-red-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-red-600 transition-colors duration-200 flex items-center justify-center space-x-2"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                        </svg>
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AllAds;