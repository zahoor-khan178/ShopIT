import BrowsingHistory from "../models/BrowsingHistory.js";

/**
 * @desc    Add or update item in user's browsing history
 * @route   POST /api/v1/browsing
 * @access  Private
 */
export const addBrowsingHistory = async (req, res) => {
  // Debug logs (visible in Vercel Runtime Logs)
  console.log("BODY:", req.body);
  console.log("USER:", req.user);

  try {
    // 1. Guard check: Ensure authentication middleware attached req.user
    if (!req.user || !req.user._id) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: User authentication required.",
      });
    }

    const { productId } = req.body;

    // 2. Guard check: Ensure productId exists in request body
    if (!productId) {
      return res.status(400).json({
        success: false,
        message: "Bad Request: 'productId' field is required in the body.",
      });
    }

    // 3. Create or Update browsing history record
    const browsing = await BrowsingHistory.create({
      user: req.user._id,
      product: productId,
    });

    // 4. Return success response
    return res.status(201).json({
      success: true,
      data: browsing,
    });
  } catch (error) {
    console.error("Error in addBrowsingHistory controller:", error);

    // Handle invalid Mongoose ObjectId formatting (e.g., malformed productId string)
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: `Invalid format for field: ${error.path}`,
      });
    }

    // Handle Mongoose schema validation errors (e.g., required fields missing on schema level)
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((val) => val.message);
      return res.status(400).json({
        success: false,
        message: messages.join(", "),
      });
    }

    // Fallback for database connection failure or unhandled server errors
    return res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};