import os
import math
import joblib
import numpy as np

MODEL_PATH = "ml_model/threat_detection_model.pkl"

model = joblib.load(MODEL_PATH)

DANGEROUS_EXTENSIONS = [
    ".exe",
    ".bat",
    ".cmd",
    ".ps1",
    ".vbs",
    ".scr",
    ".dll",
    ".js"
]

def calculate_entropy(data):

    if not data:
        return 0

    entropy = 0

    for x in range(256):

        p_x = data.count(bytes([x])) / len(data)

        if p_x > 0:
            entropy += - p_x * math.log2(p_x)

    return entropy

def analyze_file(file_path):

    filename = os.path.basename(file_path)

    extension = os.path.splitext(filename)[1].lower()

    file_size = os.path.getsize(file_path)

    with open(file_path, "rb") as f:
        content = f.read()

    entropy = calculate_entropy(content)

    dangerous_extension = (
        1 if extension in DANGEROUS_EXTENSIONS else 0
    )

    powershell_detected = (
        1 if b"powershell" in content.lower() else 0
    )

    features = np.array([[
        entropy,
        file_size,
        dangerous_extension,
        powershell_detected
    ]])

    prediction = model.predict(features)[0]

    if prediction == 0:
        threat_level = "BENIGN"

    elif prediction == 1:
        threat_level = "SUSPICIOUS"

    else:
        threat_level = "MALICIOUS"

    return {
        "filename": filename,
        "file_size_bytes": file_size,
        "entropy": round(entropy, 2),
        "dangerous_extension": bool(dangerous_extension),
        "powershell_detected": bool(powershell_detected),
        "ai_prediction": threat_level
    }