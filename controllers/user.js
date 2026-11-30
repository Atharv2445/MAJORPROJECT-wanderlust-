const User=require("../models/user.js");

//sign-up page (passport)

module.exports.renderSignupForm=(req,res)=>{
res.render("users/signup.ejs");

}

module.exports.signup=async(req,res)=>{

  try{
    let {username,email,password}=req.body;
    const newUser= new User(
        {
            username:username,
            email:email,
        }
    );

   const registeredUser= await User.register(newUser,password);
   console.log(registeredUser);
   req.login(registeredUser,(err)=>{
    if(err){

      return next(err);
       
    }
      req.flash("success","Welcome To wandurlust!")
      res.redirect("/listings");

   })
} catch(err){
    
    req.flash("error",err.message);
    res.redirect("/signup");


}}


//login (passport)
module.exports.renderLoginForm=(req,res)=>{


     res.render("users/login.ejs");

}

module.exports.login=(req,res)=>{
  req.flash("success","Welcome back to Wanderlust! You are logged in! ");
  let redirectUrl=res.locals.redirectUrl || "/listings";
  res.redirect(redirectUrl);

}


//logout (passport)

module.exports.logout=(req,res)=>{
req.logOut((err)=>{
  if (err){

    return next(err);
  }
  req.flash("success","you  are logged out!");
  res.redirect("/listings");

})


}