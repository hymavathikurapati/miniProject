
import io
import json
from pathlib import Path

import numpy as np
import tensorflow as tf
from PIL import Image, UnidentifiedImageError
from fastapi import FastAPI, File, Form, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware

from app.recommendations import get_recommendation


# PATHS AND MODEL SETTINGS

BASE_DIR = Path(__file__).resolve().parent.parent
IMAGE_SIZE = (224, 224)

MODEL_FILES = {
    "tomato": "plant_disease_model.keras",
    "maize": "maize_disease_model.keras",
    "rice": "rice_disease_model.keras",
}

CLASS_FILES = {
    "tomato": "tomato_classes.json",
    "maize": "maize_classes.json",
    "rice": "rice_classes.json",
}

ALLOWED_CONTENT_TYPES = {
    "image/jpeg",
    "image/png",
    "image/webp",
}

MAX_FILE_SIZE = 10 * 1024 * 1024


# FASTAPI APP

app = FastAPI(
    title="AgriGuard Crop Disease Detection API",
    description="AI-based crop disease prediction for Tomato, Maize and Rice.",
    version="1.0.0",
)


# CORS SETTINGS

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# LOAD MODELS AND CLASS LABELS

models = {}
class_names = {}


def load_crop_models():
    for crop, model_filename in MODEL_FILES.items():

        model_path = BASE_DIR / model_filename
        class_path = BASE_DIR / CLASS_FILES[crop]

        if not model_path.exists():
            print(f"{crop.capitalize()} model not found: {model_path}")
            continue

        if not class_path.exists():
            print(f"{crop.capitalize()} class file not found: {class_path}")
            continue

        try:
            model = tf.keras.models.load_model(model_path)

            with open(class_path, "r", encoding="utf-8") as file:
                labels = json.load(file)

            if not isinstance(labels, list) or not labels:
                raise ValueError("Class JSON must contain a non-empty list.")

            if model.output_shape[-1] != len(labels):
                raise ValueError(
                    f"{crop} model output count does not match class labels."
                )

            models[crop] = model
            class_names[crop] = labels

            print(f"{crop.capitalize()} model loaded successfully")

        except Exception as e:
            print(f"Error loading {crop} model: {e}")
            models[crop] = None
            class_names[crop] = []


# STARTUP

@app.on_event("startup")
async def startup_event():
    load_crop_models()


# HOME ROUTE

@app.get("/")
async def home():
    return {
        "message": "Welcome to AgriGuard Crop Disease Detection API",
        "supported_crops": ["tomato", "maize", "rice"],
        "status": "API is running"
    }


# HEALTH CHECK

@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "models_loaded": {
            crop: models.get(crop) is not None
            for crop in MODEL_FILES
        }
    }


# IMAGE PREPROCESSING

def preprocess_image(image_bytes):

    try:
        image = Image.open(io.BytesIO(image_bytes))
        image = image.convert("RGB")
        image = image.resize(IMAGE_SIZE)

        image_array = np.array(image, dtype=np.float32)

        # Models already contain a Rescaling layer.
        # Do not divide by 255 again.

        image_array = np.expand_dims(image_array, axis=0)

        return image_array

    except (UnidentifiedImageError, OSError, ValueError):
        raise HTTPException(
            status_code=400,
            detail="Invalid image. Please upload a valid image."
        )


# CROP DISEASE ANALYSIS API

@app.post("/analyze")
async def analyze_crop(
    file: UploadFile = File(...),
    crop: str = Form(...)
):

    crop_name = crop.strip().lower()

    # Validate crop
    if crop_name not in MODEL_FILES:
        raise HTTPException(
            status_code=400,
            detail="Unsupported crop. Choose tomato, maize or rice."
        )

    # Check whether model is loaded
    if crop_name not in models or models[crop_name] is None:
        raise HTTPException(
            status_code=503,
            detail=f"{crop_name.capitalize()} model is not available."
        )

    # Validate image type
    if file.content_type not in ALLOWED_CONTENT_TYPES:
        raise HTTPException(
            status_code=400,
            detail="Only JPG, JPEG, PNG and WEBP images are allowed."
        )

    # Read uploaded image
    image_bytes = await file.read()

    if not image_bytes:
        raise HTTPException(
            status_code=400,
            detail="Uploaded file is empty."
        )

    if len(image_bytes) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=413,
            detail="Image size must not exceed 10 MB."
        )

    # Preprocess image
    processed_image = preprocess_image(image_bytes)

    try:
        model = models[crop_name]

        predictions = model.predict(
            processed_image,
            verbose=0
        )

        predicted_index = int(np.argmax(predictions[0]))

        confidence = float(
            predictions[0][predicted_index]
        ) * 100

        labels = class_names[crop_name]

        if predicted_index >= len(labels):
            raise ValueError(
                "Prediction index does not match class labels."
            )

        disease = labels[predicted_index]

        recommendation = get_recommendation(
            crop_name,
            disease
        )

        return {
            "crop": crop_name,
            "prediction": disease,
            "confidence": round(confidence, 2),
            "recommendation": recommendation,
            "message": "Prediction completed successfully"
        }

    except HTTPException:
        raise

    except Exception as e:
        print(f"Prediction error: {e}")

        raise HTTPException(
            status_code=500,
            detail="An error occurred while analyzing the image."
        )
