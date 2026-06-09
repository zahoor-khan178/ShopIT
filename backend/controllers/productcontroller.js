
import catchAsyncError from "../middlewares/catchAsyncError.js";
import Product from "../models/product.js";
import Order from "../models/order.js";
import apiFilter from "../utils/apiFilter.js";
import Errorhandler from "../utils/errorhandler.js"






// getting all products => /api/v1/products
export const getproducts = catchAsyncError(async (req, res, next) => {

   const resperpage = 4;

   const apifilter = new apiFilter(Product, req.query).search().filters();

   //  1. Get total filtered count (before pagination)
   const filteredProductsCount = await apifilter.query.clone().countDocuments();

   //  2. Apply pagination
   apifilter.pagination(resperpage);

   //  3. Get paginated products
   const products = await apifilter.query.clone();

   if (!products) {
      return next(new Errorhandler("products not found", 404));
   }

   res.status(200).json({
      resperpage,
      filteredProductsCount,
      products,
   });

});



// craeting a new product => /api/v1/admin/products
export const newProduct = catchAsyncError(async (req, res, next) => {

   req.body.user = req.user._id;
   const product = await Product.create(req.body)
   if (!product) {
      // Use return to stop the function here if not found

      return next(new Errorhandler("product not found", 404));

   }
   res.status(200).json({
      product,
   });
})


// getting single product => /api/v1/products/:id
export const getproduct = catchAsyncError(async (req, res, next) => {

   const product = await Product.findById(req?.params?.id).populate("reviews.user");

   if (!product) {
      // Use return to stop the function here if not found

      return next(new Errorhandler("product not found", 404));

   }

   // This executes only if the product exists
   res.status(200).json({
      product,
   });


});



// update product => /api/v1/products/:id
export const updateproduct = catchAsyncError(async (req, res, next) => {


   let product = await Product.findById(req?.params?.id);

   if (!product) {
      // Use return to stop the function here if not found

      return next(new Errorhandler("product not found", 404));

   }

   // This executes only if the product exists
   product = await Product.findByIdAndUpdate(req?.params?.id, req.body, { returnDocument: 'after' });
   res.status(200).json({
      product
   })


});


// delete product => /api/v1/products/:id
export const deleteproduct = catchAsyncError(async (req, res, next) => {


   let product = await Product.findById(req?.params?.id);

   if (!product) {
      // Use return to stop the function here if not found

      return next(new Errorhandler("product not found", 404));

   }

   // This executes only if the product exists

   await product.deleteOne();

   res.status(200).json({
      message: "product deleted"
   })


});







// create/update review => /api/v1/reviews
export const createProductReview = catchAsyncError(async (req, res, next) => {
   const { rating, comment, productId } = req.body;


   const review = {
      user: req.user._id,
      ratings: Number(rating), // FIXED: Changed 'rating' to 'ratings' to match your Schema
      comment,
   };

   let product = await Product.findById(productId);

   if (!product) {
      return next(new Errorhandler("Product not found", 404));
   }

   // 2. Safely find if user already reviewed
   const isReviewed = product.reviews.find(
      (r) => r.user?.toString() === req.user._id.toString()
   );

   if (isReviewed) {
      // 3. Update existing review
      product.reviews.forEach((rev) => {
         if (rev.user?.toString() === req.user._id.toString()) {
            rev.comment = comment;
            rev.ratings = Number(rating);
         }
      });
   } else {
      // 4. Add new review
      product.reviews.push(review);
      product.numOfReviews = product.reviews.length;
   }


   product.ratings = product.reviews.reduce((acc, item) => item.ratings + acc, 0) /
      product.reviews.length;

   await product.save({ validateBeforeSave: false });

   res.status(200).json({
      success: true,
   });
});





// get all reviews => /api/v1/reviews
export const getAllReviews = catchAsyncError(async (req, res, next) => {

   const product = await Product.findById(req.query.id);

   if (!product) {
      return next(new Errorhandler("Product not found", 404));
   };

   res.status(200).json({

      reviews: product.reviews,
   })

});


// can user review => /api/v1/can_review
export const canUserReview = catchAsyncError(async (req, res, next) => {

   const order = await Order.find({

      user: req.user._id,
      "orderItems.product": req.query.productId,
   });

   if(order.length===0)
   {
      return res.status(200).json({canReview:false});
   }

   return res.status(200).json({canReview:true});




});






// delete product review => /api/v1/admin/reviews
export const deleteReview = catchAsyncError(async (req, res, next) => {



   let product = await Product.findById(req.query.productId);

   if (!product) {
      return next(new Errorhandler("Product not found", 404));
   }


   const reviews = product?.reviews?.filter(
      (review) => review._id.toString() !== req.query?.id.toString()
   );

   const numOfReviews = reviews.length;


   const ratings = numOfReviews === 0 ? 0 : product.reviews.reduce((acc, item) => item.ratings + acc, 0) /
      numOfReviews;

   product = await Product.findByIdAndUpdate(req.query.productId, { reviews, numOfReviews, ratings }, { new: true });

   res.status(200).json({
      success: true,
      product
   });
});
