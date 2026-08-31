import React from "react";

function Dashboard({ path }) {
  return (
    <div>
      <h2>Your Personalized Roadmap</h2>
      <ul>
        {path.map((course, index) => (
          <li key={index}>
            <strong>{course.title}</strong> - {course.duration}
            <br />
            Prerequisites: {course.prerequisites.join(", ") || "None"}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard;
