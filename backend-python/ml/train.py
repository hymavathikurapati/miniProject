
import tensorflow as tf
from tensorflow.keras import layers, models
from pathlib import Path
import argparse
import json

BASE_DIR = Path(__file__).resolve().parent.parent

DATASETS = {
    "tomato": BASE_DIR / "ml" / "dataset",
    "maize": BASE_DIR / "ml" / "maize_dataset",
    "rice": BASE_DIR / "ml" / "rice_dataset"
}

MODEL_NAMES = {
    "tomato": "plant_disease_model.keras",
    "maize": "maize_disease_model.keras",
    "rice": "rice_disease_model.keras"
}

parser = argparse.ArgumentParser()
parser.add_argument("crop", choices=["tomato", "maize", "rice"])
crop = parser.parse_args().crop

dataset_path = DATASETS[crop]

if not dataset_path.exists():
    raise FileNotFoundError(f"Dataset not found: {dataset_path}")

print("Selected crop:", crop)
print("Dataset:", dataset_path)

IMG_SIZE = (224, 224)
BATCH_SIZE = 32

train_data = tf.keras.utils.image_dataset_from_directory(
    dataset_path,
    validation_split=0.2,
    subset="training",
    seed=123,
    image_size=IMG_SIZE,
    batch_size=BATCH_SIZE
)

val_data = tf.keras.utils.image_dataset_from_directory(
    dataset_path,
    validation_split=0.2,
    subset="validation",
    seed=123,
    image_size=IMG_SIZE,
    batch_size=BATCH_SIZE
)

class_names = train_data.class_names
print("Classes:", class_names)

AUTOTUNE = tf.data.AUTOTUNE
train_data = train_data.cache().prefetch(AUTOTUNE)
val_data = val_data.cache().prefetch(AUTOTUNE)

model = models.Sequential([
    layers.Input(shape=(224, 224, 3)),
    layers.Rescaling(1.0 / 255),

    layers.Conv2D(32, 3, activation="relu"),
    layers.MaxPooling2D(),

    layers.Conv2D(64, 3, activation="relu"),
    layers.MaxPooling2D(),

    layers.Conv2D(128, 3, activation="relu"),
    layers.MaxPooling2D(),

    layers.Flatten(),
    layers.Dense(128, activation="relu"),
    layers.Dropout(0.5),
    layers.Dense(len(class_names), activation="softmax")
])

model.compile(
    optimizer="adam",
    loss="sparse_categorical_crossentropy",
    metrics=["accuracy"]
)

history = model.fit(
    train_data,
    validation_data=val_data,
    epochs=5
)

model_path = BASE_DIR / MODEL_NAMES[crop]
model.save(model_path)

class_path = BASE_DIR / f"{crop}_classes.json"

with open(class_path, "w") as f:
    json.dump(class_names, f)

print("Training completed!")
print("Model saved:", model_path)
print("Classes saved:", class_path)
print(
    "Validation accuracy:",
    round(history.history["val_accuracy"][-1] * 100, 2),
    "%"
)
