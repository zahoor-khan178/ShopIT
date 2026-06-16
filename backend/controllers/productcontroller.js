
import catchAsyncError from "../middlewares/catchAsyncError.js";
import Product from "../models/product.js";
import Order from "../models/order.js";
import apiFilter from "../utils/apiFilter.js";
import Errorhandler from "../utils/errorhandler.js";
import { upload_file } from "../utils/cloudinary.js";
import { delete_file } from "../utils/cloudinary.js";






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


// get products -> admin => /api/v1/admin/products
export const getAdminProducts = catchAsyncError(async (req, res, next) => {
   // Define how many items to display per page for the admin view
   const resperpage = 8;

   // 1. Initialize apiFilter with the Product model and the incoming request query
   // This allows searching by product name/ID if a query is provided, or just handles pagination
   const apifilter = new apiFilter(Product, req.query).search().filters();

   // 2. Get total filtered count (before applying pagination offsets)
   const filteredProductsCount = await apifilter.query.clone().countDocuments();

   // 3. Apply pagination options (modifies the query object internally using skip and limit)
   apifilter.pagination(resperpage);

   // 4. Execute the final paginated query
   const products = await apifilter.query.clone();

   if (!products) {
      return next(new Errorhandler("Products not found", 404));
   }

   // 5. Send back response payload matching the frontend's layout contract exactly
   res.status(200).json({
      resperpage,
      filteredProductsCount,
      products,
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


// upload product images => /api/v1/admin/products/:id/upload_images
export const uploadProductImages = catchAsyncError(async (req, res, next) => {


   let product = await Product.findById(req?.params?.id);

   if (!product) {
      // Use return to stop the function here if not found

      return next(new Errorhandler("product not found", 404));

   }

   const uploader = async (image) => upload_file(image, "ShopIT/products");
   const urls = await Promise.all((req?.body?.images).map(uploader));
   product?.images?.push(...urls);
   await product?.save();


   res.status(200).json({
      product
   });


});



// delete product image => /api/v1/admin/products/:id/delete_image
export const deleteProductImage = catchAsyncError(async (req, res, next) => {


   const product = await Product.findById(req.params.id);

    

   if (!product) {
      return next(new Errorhandler("Product not found", 404));
   }

   const isDeleted = await delete_file(req.body.imgId);

   

   if (isDeleted) {

     

      product.images = product.images.filter(
         (img) => img.public_id !== req.body.imgId
      );

    

      await product.save();

     
   }

   res.status(200).json({
      success: true,
      product
   });

});


// delete product => /api/v1/products/:id
export const deleteproduct = catchAsyncError(async (req, res, next) => {


   let product = await Product.findById(req?.params?.id);

   if (!product) {
      // Use return to stop the function here if not found

      return next(new Errorhandler("product not found", 404));

   }

   // deleting images associated with the product

   if (product.images && product.images.length > 0) {
      // Create an array of promises to delete all images simultaneously
      const deleteImagePromises = product.images.map(image => delete_file(image.public_id));
      
      // Wait for all deletions to finish
      await Promise.all(deleteImagePromises);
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
    const resperpage = 8; // Consistent with your admin dashboards visual style

    const product = await Product.findById(req.query.id).populate({
        path: "reviews.user",
        select: "name"
    });

    if (!product) {
        return next(new Errorhandler("Product not found", 404));
    }

    let reviews = product.reviews || [];

    // Optional: Server-side keyword parsing if standard text filtering is applied
    if (req.query.keyword) {
        const keyword = req.query.keyword.toLowerCase();
        reviews = reviews.filter(rev => 
            rev.comment?.toLowerCase().includes(keyword) || 
            rev._id?.toString().includes(keyword) ||
            rev.user?.name?.toLowerCase().includes(keyword)
        );
    }

    const filteredReviewsCount = reviews.length;

    // Apply manual pagination segmentation on the array slice
    const page = Number(req.query.page) || 1;
    const skip = resperpage * (page - 1);
    const paginatedReviews = reviews.slice(skip, skip + resperpage);

    res.status(200).json({
        resperpage,
        filteredReviewsCount,
        reviews: paginatedReviews,
    });
});


// can user review => /api/v1/can_review
export const canUserReview = catchAsyncError(async (req, res, next) => {

   const order = await Order.find({

      user: req.user._id,
      "orderItems.product": req.query.productId,
   });

   if (order.length === 0) {
      return res.status(200).json({ canReview: false });
   }

   return res.status(200).json({ canReview: true });




});






// delete product review => /api/v1/admin/reviews
export const deleteReview = catchAsyncError(async (req, res, next) => {
   
   // FIX 1: Extracted values out of req.query instead of req.body to prevent undefined crashes
   const productId = req.query.productId;
   const reviewId = req.query.id;

   let product = await Product.findById(productId);

   if (!product) {
      return next(new Errorhandler("Product not found", 404));
   }

   // FIX 2: Compared strings correctly against req.query items
   const reviews = product?.reviews?.filter(
      (review) => review._id.toString() !== reviewId.toString()
   );

   const numOfReviews = reviews.length;

   // FIX 3: Changed 'item.ratings' property lookup reference to 'item.rating' to avoid calculation errors
   const ratings = numOfReviews === 0 
      ? 0 
      : reviews.reduce((acc, item) => item.rating + acc, 0) / numOfReviews;

   product = await Product.findByIdAndUpdate(
      productId, 
      { reviews, numOfReviews, ratings }, 
      { new: true, runValidators: true }
   );

   res.status(200).json({
      success: true,
      product
   });
});
