import numpy as np
from PIL import Image
import io
import os
import json

# Try to import heavy ML libraries, set flags if they fail
try:
    import tensorflow as tf
    from transformers import TFAutoModelForImageClassification, AutoImageProcessor
    ML_AVAILABLE = True
except ImportError as e:
    print(f"Warning: ML dependencies not found ({e}). Running in MOCK mode.")
    ML_AVAILABLE = False
    tf = None

class CropDiseaseModel:
    def __init__(self):
        self.model_name = "linkanjarad/mobilenet_v2_1.0_224-plant-disease-identification"
        self.model = None
        self.processor = None
        
        if ML_AVAILABLE:
            # Load model and processor
            try:
                print(f"Loading Hugging Face model: {self.model_name}...")
                self.processor = AutoImageProcessor.from_pretrained(self.model_name)
                # Try loading with from_pt=True if TF weights are missing
                try:
                    self.model = TFAutoModelForImageClassification.from_pretrained(self.model_name)
                except Exception as inner_e: # Catch OSError or others
                    print(f"TensorFlow weights issue, trying generic load: {inner_e}")
                    # Fallback strategies could go here, but for now we rely on the main catch
                    self.model = TFAutoModelForImageClassification.from_pretrained(self.model_name, from_pt=True)
                    
                print("Model loaded successfully!")
            except Exception as e:
                print(f"Error loading model: {e}")
                print("Using Mock Fallback until dependencies are fixed.")
        else:
            print("ML_AVAILABLE is False. Skipping model loading.")

    def preprocess_image(self, image_bytes):
        if not ML_AVAILABLE or not self.processor:
            raise RuntimeError("ML dependencies or processor not available")
            
        image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
        # Processor returns dict of tensors (framework specific)
        inputs = self.processor(images=image, return_tensors="tf")
        return inputs

    def predict(self, image_bytes):
        if ML_AVAILABLE and self.model and self.processor:
            try:
                inputs = self.preprocess_image(image_bytes)
                
                # Inference
                outputs = self.model(**inputs)
                logits = outputs.logits
                
                predicted_class_idx = tf.math.argmax(logits, axis=-1)[0].numpy()
                confidence = tf.nn.softmax(logits, axis=-1)[0][predicted_class_idx].numpy()
                
                # Get label from config
                prediction_name = self.model.config.id2label[predicted_class_idx]
                
                return {
                    "disease": prediction_name.replace("___", " - ").replace("_", " "),
                    "confidence": float(confidence),
                    "remedy": self.get_remedy(prediction_name)
                }
            except Exception as e:
                print(f"Prediction Error: {e}")
                return self.mock_predict()
        else:
            return self.mock_predict()

    def mock_predict(self):
        # Fallback for demonstration if model is missing or fails
        import random
        import time
        time.sleep(1)
        
        # Consistent mock classes
        mock_classes = [
            'Apple___Apple_scab', 'Apple___Black_rot', 'Apple___healthy',
            'Corn_(maize)___Common_rust_', 'Corn_(maize)___healthy',
            'Potato___Early_blight', 'Potato___Late_blight', 'Potato___healthy',
            'Tomato___Bacterial_spot', 'Tomato___Early_blight', 'Tomato___healthy'
        ]
        
        prediction = random.choice(mock_classes)
        confidence = random.uniform(0.85, 0.99)
        
        return {
            "disease": prediction.replace("___", " - ").replace("_", " "),
            "confidence": confidence,
            "remedy": self.get_remedy(prediction) + " (Mock Result - Model/Deps Missing)"
        }

    def get_remedy(self, disease_name):
        # Dictionary mapping for remedies
        name_lower = disease_name.lower()
        if "healthy" in name_lower:
            return "Plant scans as healthy. Maintain regular watering and nutrient schedule."
        elif "blight" in name_lower:
            return "Prune affected leaves immediately. Apply copper-based fungicides. Improve air circulation to reduce humidity."
        elif "scab" in name_lower:
            return "Remove fallen leaves. Apply fungicides like captan or sulfur. Avoid overhead watering."
        elif "rot" in name_lower:
            return "Remove infected fruit/leaves. Ensure good drainage. Avoid injury to the plant."
        elif "rust" in name_lower:
            return "Dust with sulfur early in the morning. Remove and destroy infected leaves."
        elif "mildew" in name_lower:
            return "Mix 1 tbsp baking soda and 1/2 tsp liquid soap in 1 gallon of water and spray. Use neem oil."
        elif "fungi" in name_lower or "spot" in name_lower:
            return "Apply specific fungicide. Rotate crops. Avoid wetting foliage when watering."
        elif "virus" in name_lower:
            return "No cure for viral infections. Remove and destroy the entire plant to prevent spread. Control insect vectors like aphids."
        elif "mite" in name_lower:
            return "Spray with water stream to dislodge mites. Use miticides or neem oil if infestation is severe."
        else:
            return "Isolate the plant. Consult a local agricultural extension office for precise diagnosis."

model = CropDiseaseModel()
