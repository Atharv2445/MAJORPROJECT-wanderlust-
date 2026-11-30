const express= require('express');
const router=express.Router({mergeParams:true});
const wrapAsync = require('../utils/WrapAsync');
const listing=require("../models/listing.js");
const review=require("../models/review.js");

const { validateReview ,isLoggedIn,isReviewAuther}=require("../middleware.js");

const reviewController=require("../controllers/review.js");







//review form submition

router.post("/",isLoggedIn,validateReview ,wrapAsync(reviewController.createReview));

//review delete

router.delete("/:reviewId",isReviewAuther,wrapAsync(reviewController.destroyReview));

module.exports=router;