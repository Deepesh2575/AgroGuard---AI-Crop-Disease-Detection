from transformers import TFAutoModelForImageClassification
try:
    model = TFAutoModelForImageClassification.from_pretrained("linkanjarad/mobilenet_v2_1.0_224-plant-disease-identification")
    print("SUCCESS: Model loaded with TensorFlow")
except Exception as e:
    print(f"FAILURE: {e}")
