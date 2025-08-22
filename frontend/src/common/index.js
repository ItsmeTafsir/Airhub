import SignUP from "../pages/SignUP";

const backendDomin = process.env.REACT_APP_BACKEND_URL; //"http://localhost:8080"

const SummaryApi = {
  signUP: {
    url: `${backendDomin}/api/signup`,
    method: "post",
  },
  signIn: {
    url: `${backendDomin}/api/signin`,
    method: "post",
  },
  current_user: {
    url: `${backendDomin}/api/user-details`,
    method: "get",
  },
  logout_user: {
    url: `${backendDomin}/api/userLogout`,
    method: "get",
  },
  allUser: {
    url: `${backendDomin}/api/all-user`,
    method: "get",
  },
  userSearch: {
    url: `${backendDomin}/api/user-search`,
    method: "post",
  },
  updateUser: {
    url: `${backendDomin}/api/update-user`,
    method: "post",
  },
  updateProfile: {
    url: `${backendDomin}/api/update-profile`,
    method: "post",
  },
  deleteUser: {
    url: `${backendDomin}/api/delete-user`,
    method: "post",
  },
  allHotels: {
    url: `${backendDomin}/api/all-hotels`,
    method: "get",
  },
  createHotel: {
    url: `${backendDomin}/api/create-hotel`,
    method: "post",
  },
  updateHotel: {
    url: `${backendDomin}/api/update-hotel`,
    method: "post",
  },
  deleteHotel: {
    url: `${backendDomin}/api/delete-hotel`,
    method: "post",
  },
  createAd: {
    url: `${backendDomin}/api/createads`,
    method: "post",
  },
  getAds: {
    url: `${backendDomin}/api/getallads`,
    method: "get",
  },
  updateAd: {
    url: `${backendDomin}/api/updateads`,
    method: "put",
  },
  deleteAd: {
    url: `${backendDomin}/api/deleteads`,
    method: "delete",
  },
  createReview: {
    url: `${backendDomin}/api/createreview`,
    method: "post",
  },
  getReviewsByHotel: {
    url: `${backendDomin}/api/getreviewsbyhotel`,
    method: "post",
  },
  updateReview: {
    url: `${backendDomin}/api/updatereview`,
    method: "put",
  },
  deleteReview: {
    url: `${backendDomin}/api/deletereview`,
    method: "delete",
  },
    // Payments
  createPayment: {
    url: `${backendDomin}/api/createpaymet`,
    method: "post",
  },
  getAllPayments: {
    url: `${backendDomin}/api/allpayments`,
    method: "post",
  },
  getUserPayments: {
    url: `${backendDomin}/api/userpayments`,
    method: "post",
  },

  // Bookings
  createBooking: {
    url: `${backendDomin}/api/createbooking`,
    method: "post",
  },
  getAllBookings: {
    url: `${backendDomin}/api/allbookings`,
    method: "post",
  },
  getUserBookings: {
    url: `${backendDomin}/api/userbookings`,
    method: "post",
  },
  updateBookingStatus: {
    url: `${backendDomin}/api/updatebookingstatus`,
    method: "post",
  },
  autoCompleteBookings: {
    url: `${backendDomin}/api/autobookings`,
    method: "post",
  },
};

export default SummaryApi;
