
const express= require('express');

const router=express.Router();
const User=require("../models/user.js");
const WrapAsync = require('../utils/WrapAsync.js');
const passport=require("passport");
const { saveRedirectUrl } = require('../middleware.js');

const userController=require("../controllers/user.js");



//sign-up page (passport)
router.get("/signup",userController.renderSignupForm);

router.post("/signup",WrapAsync(userController.signup));
 
//login page (passport)

router.get("/login",userController.renderLoginForm);

router.post("/login",saveRedirectUrl, passport.authenticate('local', { failureRedirect: '/login',failureFlash:true } ,),
userController.login
)


//logout (passport)

router.get("/logout",userController.logout);


module.exports=router;