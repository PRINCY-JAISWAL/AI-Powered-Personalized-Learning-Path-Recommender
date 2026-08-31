from flask import Flask, request, jsonify
from recommender import generate_learning_path

app = Flask(__name__)

@app.route('/recommend', methods=['POST'])
def recommend():
    learner_data = request.json
    roadmap = generate_learning_path(learner_data)
    return jsonify({"learning_path": roadmap})

if __name__ == '__main__':
    app.run(debug=True)
