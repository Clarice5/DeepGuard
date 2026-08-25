import cv2
import numpy as np

def extract_frames(video_path, every_n_frames=30, resize=(160,160)):
    """
    Extract RGB frames from video every N frames.
    Returns: list of np.ndarray (H,W,3) in RGB order.
    """
    frames = []
    cap = cv2.VideoCapture(video_path)
    frame_count = 0
    while True:
        success, frame = cap.read()
        if not success:
            break
        if frame_count % every_n_frames == 0:
            frame = cv2.resize(frame, resize)
            frame = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
            frames.append(frame)
        frame_count += 1
    cap.release()
    return frames
