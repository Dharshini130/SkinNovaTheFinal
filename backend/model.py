import sys
import json
import numpy as np
from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing import image

# ------------------- CONFIG -------------------
MODEL_PATH = "backend/skin_model.h5"

# Load the pretrained model
model = load_model(MODEL_PATH)
print("Model loaded successfully!")
print("Model input shape:", model.input_shape)  # This tells you what input size to use

# ------------------- PREDICTION FUNCTION -------------------
def predict_skin_disease(img_path):
    # Use the correct target_size from model input
    _, img_height, img_width, img_channels = model.input_shape

    # Load and preprocess image
    img = image.load_img(img_path, target_size=(img_height, img_width))
    img_array = image.img_to_array(img)
    img_array = np.expand_dims(img_array, axis=0) / 255.0  # Normalize to 0-1

    # Make prediction
    preds = model.predict(img_array)[0]

    # Map prediction to disease name (assuming model outputs probabilities for each class)
    # You need to replace this list with your actual disease classes in the same order as training
    disease_classes = [
        "Melanocytic nevi",
        "Melanoma",
        "Basal cell carcinoma",
        "Actinic keratoses",
        "Benign keratosis-like lesions",
        "Dermatofibroma",
        "Vascular lesions",
        "Acne Vulgaris",
        "Contact Dermatitis"
    ]

    predicted_index = int(np.argmax(preds))
    predicted_disease = disease_classes[predicted_index]
    confidence = float(np.max(preds))

    # Simple severity logic (customize as needed)
    if confidence > 0.85:
        severity = "Severe"
    elif confidence > 0.6:
        severity = "Moderate"
    else:
        severity = "Mild"

    # Example explanations (you can improve later)
    explanations = [
        f"Model confidence: {confidence*100:.2f}%",
        f"Predicted disease: {predicted_disease}"
    ]

    return {
        "disease": predicted_disease,
        "confidence": confidence,
        "severity": severity,
        "explanations": explanations
    }

# ------------------- MAIN -------------------
if __name__ == "__main__":
    if len(sys.argv) != 2:
        print(json.dumps({"error": "Please provide image path"}))
        sys.exit(1)

    img_path = sys.argv[1]
    try:
        result = predict_skin_disease(img_path)
        print(json.dumps(result))
    except Exception as e:
        print(json.dumps({"error": str(e)}))
