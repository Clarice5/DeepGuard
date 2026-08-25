from flask import Flask, request, jsonify, render_template, send_from_directory
from flask_cors import CORS
import os, uuid
from utils.prediction import predict_deepfake

app = Flask(__name__,
            static_folder="static",
            template_folder="templates")

CORS(app)

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

# -----------------------
# FRONTEND ROUTES
# -----------------------
@app.route("/")
def index():
    """Serve the main DeepGuard page."""
    return render_template("index.html")

@app.route("/assets/<path:filename>")
def serve_assets(filename):
    """Serve images, videos, etc. from assets folder."""
    return send_from_directory(os.path.join(app.static_folder, "assets"), filename)

# -----------------------
# API ROUTE
# -----------------------
@app.route("/analyze", methods=["POST"])
def analyze():
    if "file" not in request.files:
        return jsonify({"error": "No file provided"}), 400
    file = request.files["file"]
    if file.filename == "":
        return jsonify({"error": "Empty filename"}), 400

    filename = f"{uuid.uuid4().hex}_{file.filename}"
    filepath = os.path.join(UPLOAD_FOLDER, filename)
    file.save(filepath)

    try:
        result = predict_deepfake(filepath)
        result["file"] = {"name": file.filename, "size_bytes": os.path.getsize(filepath)}
        return jsonify(result), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        try:
            os.remove(filepath)
        except:
            pass

# -----------------------
# RUN SERVER
# -----------------------
if __name__ == "__main__":
    print("SecureSight server running → http://127.0.0.1:5000")
    app.run(debug=True, port=5000)
