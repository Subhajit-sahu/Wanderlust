const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedin, isOwner, validatelisting } = require("../middleware.js");
const {
  index,
  renderNewForm,
  showListing,
  createListing,
  rendereditForm,
  updateListing,
  deleteListing,
} = require("../controllers/listings.js");

const multer = require("multer");
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });

// 1️⃣ Search Route (specific, must be before :id param route)
router.get("/search", wrapAsync(index));

// 2️⃣ New Route (specific)
router.get("/new", isLoggedin, renderNewForm);

// 3️⃣ Index & Create Listings
router
  .route("/")
  .get(wrapAsync(index))
  .post(isLoggedin, upload.single('listing[image][url]'), validatelisting, wrapAsync(createListing));

// 4️⃣ Edit Form Route (specific before :id)
router.get("/:id/edit", isLoggedin, isOwner, wrapAsync(rendereditForm));

// 5️⃣ Routes that require an :id parameter (generic)
router
  .route("/:id")
  .get(wrapAsync(showListing))
  .put(isLoggedin, isOwner, upload.single('listing[image][url]'), validatelisting, wrapAsync(updateListing))
  .delete(isLoggedin, isOwner, wrapAsync(deleteListing));

module.exports = router;
