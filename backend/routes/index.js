const express = require('express')

const router = express.Router()

const userSignUpController = require("../controller/User/userSignUp")
const userSignInController = require("../controller/User/userSignIn")
const userDetailsController = require('../controller/User/userDetails')
const authToken = require('../middleware/authToken')
const userLogout = require('../controller/User/userLogout')
const allUsers = require('../controller/User/allUsers')
const updateUser = require('../controller/User/updateUser')
const userSearchController = require('../controller/User/userSearch')
const userDeleteController = require('../controller/User/userDelete')

const updateProfile = require('../controller/User/updateProfile')
const getAllHotels = require('../controller/hotel/getAllHotels')
const createHotel = require('../controller/hotel/createHotel')
const updateHotel = require('../controller/hotel/updateHotel')
const deleteHotel = require('../controller/hotel/deleteHotel')
const getAllAds = require('../controller/ads/getAllAds')
const createAds = require('../controller/ads/createAds')
const updateAds = require('../controller/ads/updateAds')
const deleteAds = require('../controller/ads/deleteAds')
const getReviewsByHotel = require('../controller/reviews/getReviewsByHotel')
const createReview = require('../controller/reviews/createReview')
const updateReview = require('../controller/reviews/updateReview')
const deleteReview = require('../controller/reviews/deleteReview')
const createPayment = require('../controller/payments/createPayment')
const getAllPayments = require('../controller/payments/getAllPayments')
const getUserPayments = require('../controller/payments/getUserPayments')
const createBooking = require('../controller/bookings/createBooking')
const getAllBookings = require('../controller/bookings/getAllBookings')
const getUserBookings = require('../controller/bookings/getUserBookings')
const updateBookingStatus = require('../controller/bookings/updateBookingStatus')
const autoCompleteBookings = require('../controller/bookings/autoCompleteBookings')



router.post("/signup",userSignUpController)
router.post("/signin",userSignInController)
router.get("/user-details",authToken,userDetailsController)
router.get("/userLogout",userLogout)


//admin panel
router.get("/all-user",authToken,allUsers)
router.post("/user-search",userSearchController)
router.post("/update-user",authToken,updateUser)
router.post("/update-profile",authToken,updateProfile)
router.post("/delete-user",authToken,userDeleteController)


//Hotel Routes
router.get("/all-hotels", getAllHotels);
router.post("/create-hotel", authToken, createHotel);
router.post("/update-hotel", authToken, updateHotel);
router.post("/delete-hotel", authToken, deleteHotel);


//Ads
router.get("/getallads", getAllAds);
router.post("/createads",authToken, createAds);
router.put("/updateads",authToken, updateAds);
router.delete("/deleteads",authToken, deleteAds);


// Reviews
router.post("/getreviewsbyhotel", getReviewsByHotel);       
router.post("/createreview", authToken, createReview);     
router.put("/updatereview", authToken, updateReview);     
router.delete("/deletereview", authToken, deleteReview);  


// Payments
router.post("/createpaymet", authToken, createPayment); // user must be logged in to pay
router.post("/allpayments", authToken, getAllPayments); // maybe admin only
router.post("/userpayments", authToken, getUserPayments); // user-specific payments

// Bookings
router.post("/createbooking", authToken, createBooking); // user must be logged in to book
router.post("/allbookings", authToken, getAllBookings); // maybe admin only
router.post("/userbookings", authToken, getUserBookings); // user-specific bookings
router.post("/updatebookingstatus", authToken, updateBookingStatus); // admin or hotel staff
router.post("/autobookings", authToken, autoCompleteBookings); // user-specific autocomplete


module.exports = router