export async function getRecommendations(learnerData) {
  const response = await fetch("http://localhost:5000/recommend", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(learnerData)
  });
  return response.json();
}
