

export const getRecommendations = async (
  userId,
  algorithm = "hybrid"
) => {

  const response = await fetch(
    "http://localhost:5000/api/recommend",
    {
      method:"POST",

      headers:{
        "Content-Type":"application/json"
      },

      body:JSON.stringify({
        user_id:userId,
        algorithm:algorithm
      })
    }
  );


  return await response.json();

};