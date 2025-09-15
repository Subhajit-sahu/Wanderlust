const Listing = require("../models/listing.js");
const Review = require("../models/review.js");

module.exports.createReviews = async (req,res) => {
    let listing = await Listing.findById(req.params.id);
    let {comment,rating} = req.body.review;
    let newreview = new Review({
        comment,
        rating
    })
    newreview.author = req.user._id;
    await newreview.save();
    listing.reviews.push(newreview);
    await listing.save();
    console.log("New Reviews saved");
    req.flash("success","New Review Created");
    // res.send("New reviews saved");
    res.redirect(`/listings/${listing._id}`);
}

module.exports.deleteReview = async (req,res) => {
    let { id ,reviewId } = req.params;
    await Listing.findByIdAndUpdate(id,{$pull : {reviews : reviewId}})
    let result = await Review.findByIdAndDelete(reviewId);
    req.flash("success","Review Deleted");
    res.redirect(`/listings/${id}`);
    console.log(result);
}