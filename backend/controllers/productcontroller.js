import catchAsyncError from "../middlewares/catchAsyncError.js";
import Product from "../models/product.js";
import Order from "../models/order.js";
import apiFilter from "../utils/apiFilter.js";
import Errorhandler from "../utils/errorhandler.js";
import { upload_file } from "../utils/cloudinary.js";
import { delete_file } from "../utils/cloudinary.js";


// getting all latest products with page pagination => /api/v1/products?page=X
export const getproducts = catchAsyncError(async (req, res, next) => {

   const resperpage = 4;

   // Force query filter to target products where typeTag is explicitly "Latest"
   const queryData = { ...req.query, typeTag: "Latest" };
   const apifilter = new apiFilter(Product.find({ typeTag: "Latest" }), queryData).search().filters();

   //  1. Get total filtered count for Latest items (before pagination offsets)
   const filteredProductsCount = await apifilter.query.clone().countDocuments();

   //  2. Apply pagination offset
   apifilter.pagination(resperpage);

   //  3. Get paginated latest products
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


// getting trending products with page pagination => /api/v1/trending?page=X
export const getTrendingProducts = catchAsyncError(async (req, res, next) => {

   const resperpage = 4;

   // Force query filter to target products where typeTag is explicitly "Trending"
   const queryData = { ...req.query, typeTag: "Trending" };
   const apifilter = new apiFilter(Product.find({ typeTag: "Trending" }), queryData).search().filters();

   // 1. Get total filtered count for Trending items (before pagination offsets)
   const filteredProductsCount = await apifilter.query.clone().countDocuments();

   // 2. Apply pagination offset
   apifilter.pagination(resperpage);

   // 3. Get paginated trending products
   const products = await apifilter.query.clone();

   if (!products) {
      return next(new Errorhandler("Trending products not found", 404));
   }

   res.status(200).json({
      resperpage,
      filteredProductsCount,
      products,
   });
});


// creating a new product => /api/v1/admin/products
export const newProduct = catchAsyncError(async (req, res, next) => {

   req.body.user = req.user._id;
   const product = await Product.create(req.body)
   if (!product) {
      return next(new Errorhandler("Failed to create product", 400));
   }
   res.status(200).json({
      product,
   });
})


// getting single product => /api/v1/products/:id
export const getproduct = catchAsyncError(async (req, res, next) => {

   const product = await Product.findById(req?.params?.id).populate("reviews.user");

   if (!product) {
      return next(new Errorhandler("product not found", 404));
   }

   res.status(200).json({
      product,
   });
});


// get products -> admin => /api/v1/admin/products
export const getAdminProducts = catchAsyncError(async (req, res, next) => {
   const resperpage = 8;

   const apifilter = new apiFilter(Product, req.query).search().filters();
   const filteredProductsCount = await apifilter.query.clone().countDocuments();
   apifilter.pagination(resperpage);
   const products = await apifilter.query.clone();

   if (!products) {
      return next(new Errorhandler("Products not found", 404));
   }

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
      return next(new Errorhandler("product not found", 404));
   }

   product = await Product.findByIdAndUpdate(req?.params?.id, req.body, { returnDocument: 'after' });
   res.status(200).json({
      product
   })
});


// upload product images => /api/v1/admin/products/:id/upload_images
export const uploadProductImages = catchAsyncError(async (req, res, next) => {

   let product = await Product.findById(req?.params?.id);

   if (!product) {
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
      return next(new Errorhandler("product not found", 404));
   }

   if (product.images && product.images.length > 0) {
      const deleteImagePromises = product.images.map(image => delete_file(image.public_id));
      await Promise.all(deleteImagePromises);
   }
   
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
      ratings: Number(rating),
      comment,
   };

   let product = await Product.findById(productId);

   if (!product) {
      return next(new Errorhandler("Product not found", 404));
   }

   const isReviewed = product.reviews.find(
      (r) => r.user?.toString() === req.user._id.toString()
   );

   if (isReviewed) {
      product.reviews.forEach((rev) => {
         if (rev.user?.toString() === req.user._id.toString()) {
            rev.comment = comment;
            rev.ratings = Number(rating);
         }
      });
   } else {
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
    const resperpage = 8;

    const product = await Product.findById(req.query.id).populate({
        path: "reviews.user",
        select: "name"
    });

    if (!product) {
        return next(new Errorhandler("Product not found", 404));
    }

    let reviews = product.reviews || [];

    if (req.query.keyword) {
        const keyword = req.query.keyword.toLowerCase();
        reviews = reviews.filter(rev => 
            rev.comment?.toLowerCase().includes(keyword) || 
            rev._id?.toString().includes(keyword) ||
            rev.user?.name?.toLowerCase().includes(keyword)
        );
    }

    const filteredReviewsCount = reviews.length;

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
   
   const productId = req.query.productId;
   const reviewId = req.query.id;

   let product = await Product.findById(productId);

   if (!product) {
      return next(new Errorhandler("Product not found", 404));
   }

   const reviews = product?.reviews?.filter(
      (review) => review._id.toString() !== reviewId.toString()
   );

   const numOfReviews = reviews.length;

   const ratings = numOfReviews === 0 
      ? 0 
      : reviews.reduce((acc, item) => item.ratings + acc, 0) / numOfReviews;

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