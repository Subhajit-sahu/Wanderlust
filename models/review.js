const mongoose = require("mongoose");
const {Schema} = mongoose;
const User = require("./user.js")
const reviewSchema = new Schema({
    comment : String,
    rating : {
        type : Number,
        min : 1,
        max : 5
    },
    craetedAt : {
        type : Date,
        default : Date.now(),
    },
    author : {
        type : Schema.Types.ObjectId,
        ref : "User"
    }
})
const Review = mongoose.model("Review",reviewSchema);
module.exports = Review;