
export default (controllerfunction)=>(req,res,next)=>
    Promise.resolve(controllerfunction(req,res,next)).catch(next);


//This is a higher-order wrapper function commonly named catchAsync or asyncHandler. 
// Its sole purpose is to eliminate repetitive try...catch blocks inside asynchronous
//  Express controller functions by automatically catching 
// rejected promises and passing errors to Express's global error handler.
