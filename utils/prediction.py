import os
import numpy as np
from .frame_extraction import extract_frames

import tensorflow as tf
from tensorflow.keras.models import load_model

# Load model once
MODEL_PATH = os.environ.get("DG_MODEL_PATH", "model_meso.h5")
MODEL = load_model(MODEL_PATH, compile=False)

def predict_deepfake(video_path):
    """
    Extract frames, preprocess, and predict deepfake probability.
    Returns dict with authenticity_score and frame details.
    """
    frames = extract_frames(video_path)
    if len(frames) == 0:
        raise ValueError("No frames extracted from video")

    # Normalize
    X = np.array(frames, dtype=np.float32) / 255.0

    # Predict on each frame
    preds = MODEL.predict(X, verbose=0).flatten()
    avg_fake = float(np.mean(preds))
    authenticity = round((1 - avg_fake) * 100, 2)
    is_fake = avg_fake > 0.5

    return {
        "authenticity_score": authenticity,
        "is_fake": is_fake,
        "frames_analyzed": len(preds),
        "per_frame": [
            {"index": i, "fake_prob": round(float(p), 3)}
            for i, p in enumerate(preds.tolist())
        ],
    }
