const listing=require("../models/listing");
const review=require("../models/review");



module.exports.createReview=async(req,res)=>{
   let { id } = req.params;
    let targetListing = await listing.findById(id);
    const newReview = new review(req.body.review); 
    newReview.auther=req.user._id;
    console.log(newReview);
     targetListing.reviews.push(newReview);


    await newReview.save();
    await targetListing.save();
     req.flash("success","New Review Created!");

   
    res.redirect(`/listings/${id}`);

    

}


module.exports.destroyReview=async(req,res)=>{

    let {id,reviewId}=req.params;
    await listing.findByIdAndUpdate(id,{$pull:{reviews:reviewId}}); 
    await review.findByIdAndDelete(reviewId);
     req.flash("success"," Review Deleted!");

    res.redirect(`/listings/${id}`);

                
}