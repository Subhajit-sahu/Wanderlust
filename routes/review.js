const express = require("express");
const router = express.Router({mergeParams:true});
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const Review = require("../models/review.js");
const {validateReview, isLoggedin,isReviewAuthor} = require("../middleware.js");
const {createReviews,deleteReview} = require("../controllers/reviews.js");

// Review Route
router.post("/", validateReview,isLoggedin, wrapAsync(createReviews));

// Delete Review Route
router.delete("/:reviewId",isLoggedin,isReviewAuthor,wrapAsync(deleteReview))

module.exports = router;