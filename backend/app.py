from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)

# Enable CORS (Good practice, allows browser testing if needed)
CORS(app)

@app.route('/')
def home():
    print("Request received from Frontend!") # This logs to AWS CloudWatch
    return jsonify({
        "message": "Hello from Flask Backend! (Connected via Internal Network)",
        "status": "Running"
    })

if __name__ == '__main__':
    # IMPORTANT: host='0.0.0.0' is required for Docker containers
    # to be accessible from outside the container itself.
    app.run(host='0.0.0.0', port=5000)