# 🌱 AgriGuard – Crop Disease Detection System

**AgriGuard: Computer Vision Based Pest and Disease Detection System for Agricultural Crops**

AgriGuard is a web-based crop disease detection system that uses Deep Learning and Computer Vision to identify diseases in agricultural crops through leaf images. The system helps farmers identify possible crop diseases and provides suitable treatment recommendations and preventive measures.

The application currently supports **Tomato, Maize, and Rice** crops.

## 🚀 Features

- **Crop Disease Detection:** Identifies crop diseases by analyzing uploaded leaf images.
- **Multiple Crop Support:** Supports Tomato, Maize, and Rice.
- **Deep Learning Models:** Uses trained CNN-based models for image classification.
- **Confidence Score:** Displays the model's prediction confidence.
- **Disease Information:** Provides information about the detected disease.
- **Treatment Recommendations:** Suggests suitable pesticide-related recommendations.
- **Preventive Measures:** Provides guidance to help prevent crop diseases.
- **User-Friendly Interface:** Simple and easy-to-use web application.

## 🌾 Supported Crops and Diseases

### 1. Tomato
- Early Blight
- Healthy
- Late Blight
- Leaf Mold
- Septoria Leaf Spot
- Spider Mites

### 2. Maize
- Common Rust
- Gray Leaf Spot
- Healthy
- Northern Leaf Blight

### 3. Rice
- Bacterial Leaf Blight
- Brown Spot
- Healthy
- Leaf Blast
- Leaf Scald
- Sheath Blight

## 🛠️ Technologies Used

| Component | Technology |
|---|---|
| Frontend | React.js |
| Frontend Build Tool | Vite |
| Styling | CSS |
| Backend | Python |
| Backend Framework | FastAPI |
| Deep Learning | TensorFlow / Keras |
| Image Processing | OpenCV, Pillow |
| Numerical Processing | NumPy |
| API Testing | Swagger UI |
| Version Control | Git and GitHub |

## 🧠 System Architecture

The AgriGuard system follows a frontend-backend architecture.

1. The user opens the AgriGuard web application.
2. The user selects a crop (Tomato, Maize, or Rice).
3. The user uploads a leaf image.
4. The frontend sends the image and crop selection to the FastAPI backend.
5. The backend preprocesses the image.
6. The corresponding trained deep learning model analyzes the image.
7. The system identifies the predicted disease and confidence score.
8. The result is displayed with relevant treatment recommendations and preventive measures.

## 📂 Project Structure

```text
AgriGuard/
│
├── backend-python/
│   ├── app/
│   │   ├── main.py
│   │   └── recommendations.py
│   │
│   ├── ml/
│   │   ├── plant_disease_model.keras
│   │   ├── maize_disease_model.keras
│   │   ├── rice_disease_model.keras
│   │   ├── tomato_classes.json
│   │   ├── maize_classes.json
│   │   └── rice_classes.json
│   │
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── index.html
│
├── README.md
└── .gitignore
```

*Note: The structure above represents the main application components. Dataset folders and additional frontend files may also be present in the repository.*

## ⚙️ Installation and Setup

### Prerequisites

Install the following software:

- Python
- Node.js and npm
- Git
- Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/hymavathikurapati/miniProject.git
```

### Step 2: Open the Project

```bash
cd miniProject
```

### Step 3: Set Up the Python Backend

```bash
cd backend-python
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate the virtual environment in Windows PowerShell:

```powershell
..\venv\Scripts\Activate.ps1
```

Install the backend dependencies:

```bash
pip install -r requirements.txt
```

### Step 4: Run the Backend

```bash
uvicorn app.main:app --reload --port 8080
```

Backend URL:

```text
http://127.0.0.1:8080
```

Swagger API documentation:

```text
http://127.0.0.1:8080/docs
```

### Step 5: Run the Frontend

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the frontend in your browser using the URL displayed in the terminal (usually `http://localhost:5173`).

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API welcome information |
| GET | `/health` | Checks backend and model status |
| POST | `/analyze` | Analyzes an uploaded crop leaf image |

### Disease Detection API

The `/analyze` endpoint accepts:

- `file`: Uploaded leaf image.
- `crop`: Selected crop name.

The backend processes the image using the corresponding crop model and returns the prediction results.

## 🧪 Testing

The project can be tested using:

- Swagger UI for backend API testing.
- Different leaf images for disease classification.
- Different crop selections to verify model loading.
- Frontend testing for image upload and result display.
- Backend health endpoint to verify model availability.

## 🎯 Project Objectives

- To develop an automated crop disease detection system.
- To apply Deep Learning and Computer Vision in agriculture.
- To reduce the time required for preliminary disease identification.
- To provide useful treatment and preventive recommendations.
- To support farmers through a simple web-based application.

## 🔮 Future Enhancements

- Add support for more agricultural crops.
- Improve model accuracy using larger and more diverse datasets.
- Introduce multilingual support for farmers.
- Enhance disease severity estimation.
- Expand treatment and preventive recommendations.
- Deploy the application to a cloud platform.

## 👩‍💻 Project Team

**Project: AgriGuard – Computer Vision Based Pest and Disease Detection System for Agricultural Crops**

- H. Likitha
- K. Hymavathi
- V. Dharani

## 📌 Conclusion

AgriGuard combines Deep Learning, Computer Vision, and web technologies to develop a crop disease detection platform. By supporting Tomato, Maize, and Rice, the system aims to help users identify crop diseases and access relevant treatment recommendations through an easy-to-use interface.

---

**GitHub Repository:**  
https://github.com/hymavathikurapati/miniProject

**Developed as an Academic Project.**
