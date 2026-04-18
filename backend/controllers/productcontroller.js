
import catchAsyncError from "../middlewares/catchAsyncError.js";
import Product from "../models/product.js";
import apiFilter from "../utils/apiFilter.js";
import Errorhandler from "../utils/errorhandler.js"






// getting all products => /api/v1/products
export const getproducts = catchAsyncError(async (req, res,next) => {

   const resperpage=4;
   const apifilter=new apiFilter(Product,req.query).search().filters();
   let products=await apifilter.query;
   apifilter.pagination(resperpage);
   products=await apifilter.query.clone();
   let productcount=products.length;
   
   // const products = await Product.find();
    if (!products) {
      // Use return to stop the function here if not found

      return next(new Errorhandler("products not found", 404));
     
   }

   res.status(200).json({
      resperpage,
      productcount,
      products,
   });

});



// craeting a new product => /api/v1/admin/products
export const newProduct = catchAsyncError(async (req, res,next) => {

   req.body.user=req.user._id;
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

   const product = await Product.findById(req?.params?.id);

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
export const updateproduct = catchAsyncError(async (req, res,next) => {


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
export const deleteproduct = catchAsyncError(async (req, res,next) => {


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


