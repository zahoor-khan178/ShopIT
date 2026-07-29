export const getRecommendations = async (
  userId,
  algorithm = "hybrid"
) => {
  try {
    // 1. Get the base API URL from env variables, or fallback to relative path / local dev
    const API_BASE = process.env.REACT_APP_BACKEND_API_URL || "http://localhost:4000/api/v1";

    // 2. Call your Express backend proxy endpoint
    const response = await fetch(`${API_BASE}/recommendations`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        user_id: userId,
        algorithm: algorithm,
      }),
    });

    if (!response.ok) {
      throw new Error(`Server error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching recommendations:", error);
    return { success: false, recommended_products: [] };
  }
};