from sklearn.ensemble import RandomForestClassifier
import joblib
import numpy as np

X = np.array([
    [2.1, 1200, 0, 0],
    [3.0, 3000, 0, 0],
    [7.8, 8000000, 1, 1],
    [8.2, 12000000, 1, 1],
    [5.1, 45000, 0, 0],
    [7.5, 9500000, 1, 1],
    [1.2, 500, 0, 0],
    [6.8, 6700000, 1, 1],
    [8.9, 15000000, 1, 1],
    [4.5, 25000, 0, 0]
])

y = np.array([
    0,
    0,
    2,
    2,
    1,
    2,
    0,
    1,
    2,
    0
])

model = RandomForestClassifier(
    n_estimators=100,
    random_state=42
)

model.fit(X, y)

joblib.dump(
    model,
    "threat_detection_model.pkl"
)

print("AI Threat Detection Model Trained Successfully")