
const express= require('express');
const router=express.Router();
const wrapAsync = require('../utils/WrapAsync');
const listing=require("../models/listing.js");
const { listingSchema } = require("../schema.js"); 
const {isLoggedIn,isOwner,valdiateListing}=require("../middleware.js");
const { populate } = require('../models/user.js');

const listingController=require("../controllers/listing.js");








//allListings
 router.get("/",wrapAsync(listingController.index));

//create new listings
router.get("/new" ,isLoggedIn,listingController.renderNewForm);

//show in detail

router.get("/:id" ,wrapAsync(listingController.showListings));



router.post("/",valdiateListing,wrapAsync(listingController.createListing));

//edit

router.get("/:id/edit",isLoggedIn,isOwner,wrapAsync(listingController.renderEditForm));

//update route
router.patch("/:id",valdiateListing,isOwner,wrapAsync(listingController.updateListing));

router.delete("/:id",isLoggedIn,isOwner,wrapAsync(listingController.destroyListing));


module.exports=router;
