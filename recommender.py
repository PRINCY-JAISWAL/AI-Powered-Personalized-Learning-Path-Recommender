import json

def load_courses():
    with open("models/course_data.json", "r") as f:
        return json.load(f)

def generate_learning_path(learner_data):
    courses = load_courses()
    interests = learner_data.get("interests", [])
    level = learner_data.get("level", "beginner")

    # Simple rule-based recommender
    recommended = []
    for course in courses:
        if any(interest in course["tags"] for interest in interests):
            if course["level"] == level or level == "beginner":
                recommended.append(course)

    # Build roadmap with prerequisites
    roadmap = []
    for course in recommended:
        roadmap.append({
            "title": course["title"],
            "duration": course["duration"],
            "prerequisites": course.get("prerequisites", [])
        })
    return roadmap
