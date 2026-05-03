



import Errorhandler from "../utils/errorhandler.js";

export default (err, req, res, next) => {

  let error = {
    statuscode: err?.statuscode || 500,
    message: err?.message || "Internal Server Error",
  };

  // Invalid MongoDB ID
  if (err.name === "CastError") {
    const message = `Resource not found. Invalid ${err?.path}`;
    error = new Errorhandler(message, 404);
  }

  //  Mongoose Validation Error
  if (err.name === "ValidationError") {
    const message = Object.values(err.errors).map((val) => val.message);
    error = new Errorhandler(message, 400);
  }

  //  Duplicate Key Error
  if (err.code === 11000) {
    const message = `Duplicate field value entered: ${Object.keys(err.keyValue)}`;
    error = new Errorhandler(message, 400);
  }

  //  Invalid JWT
  if (err.name === "JsonWebTokenError") {
    const message = "JWT is invalid. Please login again.";
    error = new Errorhandler(message, 401);   
  }

  //  Expired JWT
  if (err.name === "TokenExpiredError") {
    const message = "JWT has expired. Please login again.";
    error = new Errorhandler(message, 401);   
  }

  //  Development response
  if (process.env.NODE_ENV === "DEVELOPMENT") {
    return res.status(error.statuscode).json({
      success: false,
      message: error.message,
      error: err,
      stack: err?.stack,
    });
  }

  //  Production response
  if (process.env.NODE_ENV === "PRODUCTION") {
    return res.status(error.statuscode).json({
      success: false,
      message: error.message,
    });
  }

};









































































// import  JsonWebTokenError  from "jsonwebtoken";
// import TokenExpiredError from "jsonwebtoken";
// import Errorhandler from "../utils/errorhandler.js";


// export default (err, req, res, next) => {


//     let error =
//     {
//         statuscode: err?.statuscode || 500,
//         message: err?.message || "enternal server error",
//     }
    
//     // invalid mongoose id Error
//     if(err.name==="CastError")
//     {
//         const message=`Resource not found, invalid ${err?.path}`;
//         error=new Errorhandler(message,404);
//     }
//     // validation error
//     if(err.name==="ValidatorError")
//     {
//         const message=Object.values(err.errors).map((value)=>value.message);
//         error=new Errorhandler(message,400);
//     }


//      // handle mongoose duplicate key Error
//     if(err.code===11000)
//     {
//         const message=`Duplicate  ${Object.keys(err.keyValue)}`;
//         error=new Errorhandler(message,400);
//     }

//      // handle wrong jwt Error
//     if(err.name===JsonWebTokenError)
//     {
//         const message=`jsonWebToken is invalid. Try Again !!`;
//         error=new Errorhandler(message,401);
//     }

//      // handle expired jwt Error
//     if(err.name===TokenExpiredError)
//     {
//         const message=`jsonWebToken Has Expired. Try Again !!`;
//         error=new Errorhandler(message,401);
//     }
   

//     if (process.env.NODE_ENV === "DEVELOPMENT") {
//         res.status(error.statuscode).json({

//             success: false,
//             message: error.message,
//             error:err,
//             stack:err?.stack,
//         });
//     }




//     if (process.env.NODE_ENV === "PRODUCTION") {
//         res.status(error.statuscode).json({

//             success: false,
//             message: error.message,
//         });
//     }

// };