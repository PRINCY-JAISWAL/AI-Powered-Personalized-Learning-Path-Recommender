import React, { useState } from "react";
import Dashboard from "./components/Dashboard";
import { getRecommendations } from "./services/api";

function App() {
  const [path, setPath] = useState([]);

  const handleSubmit = async () => {
    const learnerData = {
      interests: ["python", "ai"],
      level: "beginner"
    };
    const result = await getRecommendations(learnerData);
    setPath(result.learning_path);
  };

  return (
    <div>
      <h1>AI Learning Path Recommender</h1>
      <button onClick={handleSubmit}>Generate Path</button>
      <Dashboard path={path} />
    </div>
  );
}

export default App;
