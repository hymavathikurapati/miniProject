
RECOMMENDATIONS = {
    "tomato": {
        "Early_Blight": {
            "title": "Tomato Early Blight",
            "summary": "The model detected a pattern associated with early blight.",
            "actions": [
                "Seek local agricultural advice to confirm the diagnosis.",
                "Remove heavily affected leaves when appropriate.",
                "Avoid wetting leaves during irrigation.",
            ],
            "prevention": [
                "Use healthy seeds and locally recommended varieties.",
                "Maintain suitable spacing and airflow.",
                "Rotate crops and manage infected plant residues.",
            ],
            "pesticide_note": "Consult a qualified agricultural professional before considering any locally approved treatment.",
        },
        "Healthy": {
            "title": "Tomato - No Disease Pattern Detected",
            "summary": "The model classified this image as healthy. Continue monitoring the plant.",
            "actions": [
                "Continue regular plant inspection.",
                "Maintain balanced watering and nutrition.",
            ],
            "prevention": [
                "Use healthy seeds.",
                "Maintain suitable spacing.",
                "Remove weeds and manage plant residues.",
            ],
            "pesticide_note": "No pesticide recommendation is made for a healthy prediction.",
        },
        "Late_Blight": {
            "title": "Tomato Late Blight",
            "summary": "The model detected a pattern associated with late blight.",
            "actions": [
                "Seek local agricultural advice promptly to confirm the diagnosis.",
                "Avoid overhead irrigation where possible.",
                "Remove affected plant material according to local guidance.",
            ],
            "prevention": [
                "Use healthy planting material.",
                "Maintain good airflow between plants.",
                "Monitor plants regularly during humid weather.",
            ],
            "pesticide_note": "Consult a qualified agricultural professional for confirmation and any currently approved treatment options.",
        },
        "Leaf_Mold": {
            "title": "Tomato Leaf Mold",
            "summary": "The model detected a pattern associated with leaf mold.",
            "actions": [
                "Check plants for spreading symptoms.",
                "Improve ventilation around plants.",
                "Avoid prolonged leaf wetness.",
            ],
            "prevention": [
                "Maintain suitable plant spacing.",
                "Use healthy planting material.",
                "Manage infected plant residues.",
            ],
            "pesticide_note": "Ask a qualified agricultural professional whether any locally approved treatment is appropriate.",
        },
        "Septoria_Leaf_Spot": {
            "title": "Tomato Septoria Leaf Spot",
            "summary": "The model detected a pattern associated with Septoria leaf spot.",
            "actions": [
                "Seek confirmation if symptoms are spreading.",
                "Remove affected lower leaves when appropriate.",
                "Avoid splashing soil onto leaves during watering.",
            ],
            "prevention": [
                "Use healthy seeds and seedlings.",
                "Maintain suitable spacing.",
                "Rotate crops and manage plant residues.",
            ],
            "pesticide_note": "Consult a qualified agricultural professional before considering chemical control.",
        },
        "Spider_Mites": {
            "title": "Tomato Spider Mites",
            "summary": "The model detected a pattern associated with spider mite damage.",
            "actions": [
                "Inspect the undersides of leaves for signs of mites.",
                "Check nearby plants for similar symptoms.",
                "Seek local agricultural advice to confirm the cause.",
            ],
            "prevention": [
                "Monitor plants regularly.",
                "Manage weeds around the crop.",
                "Maintain suitable plant health and growing conditions.",
            ],
            "pesticide_note": "Confirm the pest before considering any control product. Consult a qualified agricultural professional.",
        },
    },

    "maize": {
        "Common_Rust": {
            "title": "Maize Common Rust",
            "summary": "The model detected a pattern associated with common rust.",
            "actions": [
                "Monitor leaves for spreading symptoms.",
                "Seek local agricultural advice if symptoms increase.",
                "Manage crop residues according to local guidance.",
            ],
            "prevention": [
                "Use locally recommended resistant varieties.",
                "Maintain balanced crop nutrition.",
                "Inspect the crop regularly.",
            ],
            "pesticide_note": "Consult a qualified agricultural professional for confirmation and approved management options.",
        },
        "Gray_Leaf_Spot": {
            "title": "Maize Gray Leaf Spot",
            "summary": "The model detected a pattern associated with gray leaf spot.",
            "actions": [
                "Monitor the crop for increasing leaf symptoms.",
                "Manage infected crop residues according to local advice.",
                "Maintain balanced crop nutrition.",
            ],
            "prevention": [
                "Use locally recommended resistant varieties.",
                "Rotate crops where appropriate.",
                "Maintain suitable plant spacing and field hygiene.",
            ],
            "pesticide_note": "Ask a qualified agricultural professional to confirm the disease and advise on locally approved options.",
        },
        "Healthy": {
            "title": "Maize - No Disease Pattern Detected",
            "summary": "The model classified this image as healthy. Continue regular monitoring.",
            "actions": [
                "Continue field inspection.",
                "Maintain balanced irrigation and crop nutrition.",
            ],
            "prevention": [
                "Use quality seeds.",
                "Follow locally recommended planting practices.",
                "Manage weeds and crop residues.",
            ],
            "pesticide_note": "No pesticide recommendation is made for a healthy prediction.",
        },
        "Northern_Leaf_Blight": {
            "title": "Maize Northern Leaf Blight",
            "summary": "The model detected a pattern associated with northern leaf blight.",
            "actions": [
                "Monitor leaves for spreading symptoms.",
                "Seek local agricultural advice to confirm the diagnosis.",
                "Manage infected crop residues according to local guidance.",
            ],
            "prevention": [
                "Use locally recommended resistant varieties.",
                "Rotate crops where appropriate.",
                "Maintain good field hygiene.",
            ],
            "pesticide_note": "Consult a qualified agricultural professional before considering any chemical treatment.",
        },
    },

    "rice": {
        "Bacterial_Leaf_Blight": {
            "title": "Rice Bacterial Leaf Blight",
            "summary": "The model detected a pattern associated with bacterial leaf blight.",
            "actions": [
                "Seek local agricultural advice promptly to confirm the diagnosis.",
                "Maintain appropriate field water management and avoid excessive nitrogen.",
                "Remove volunteer rice and manage infected residues according to local guidance.",
            ],
            "prevention": [
                "Use locally recommended resistant varieties.",
                "Use healthy seed and balanced fertilizer management.",
                "Keep field channels and bunds maintained.",
            ],
            "pesticide_note": "Bacterial diseases need careful diagnosis. Consult a qualified agricultural professional and follow current government guidance.",
        },
        "Brown_Spot": {
            "title": "Rice Brown Spot",
            "summary": "The model detected a pattern associated with brown spot.",
            "actions": [
                "Check crop nutrition and soil condition with local agricultural guidance.",
                "Maintain suitable water management.",
                "Remove heavily infected residues after harvest.",
            ],
            "prevention": [
                "Use healthy, quality seed.",
                "Maintain balanced crop nutrition based on soil testing where available.",
                "Manage crop residues and weeds between seasons.",
            ],
            "pesticide_note": "Ask a qualified agricultural professional to confirm the disease and advise whether any currently approved treatment is appropriate.",
        },
        "Leaf_Blast": {
            "title": "Rice Leaf Blast",
            "summary": "The model detected a pattern associated with rice blast.",
            "actions": [
                "Monitor the field for new lesions and changing symptoms.",
                "Avoid excessive nitrogen and maintain balanced crop nutrition.",
                "Maintain field water management according to local extension advice.",
            ],
            "prevention": [
                "Use locally recommended resistant varieties.",
                "Use healthy seed and appropriate planting density.",
                "Manage volunteer rice and crop residues between seasons.",
            ],
            "pesticide_note": "Consult a qualified local agricultural professional for confirmation and any approved disease-management options.",
        },
        "Leaf_Scald": {
            "title": "Rice Leaf Scald",
            "summary": "The model detected a pattern associated with leaf scald.",
            "actions": [
                "Monitor the crop and check whether symptoms are spreading.",
                "Maintain balanced crop nutrition and appropriate water management.",
                "Manage infected crop residues after harvest.",
            ],
            "prevention": [
                "Use healthy seed and locally recommended varieties.",
                "Avoid excessive nitrogen application.",
                "Keep field and irrigation management consistent with local guidance.",
            ],
            "pesticide_note": "Seek confirmation from a qualified agricultural professional before considering any chemical control.",
        },
        "Sheath_Blight": {
            "title": "Rice Sheath Blight",
            "summary": "The model detected a pattern associated with sheath blight.",
            "actions": [
                "Monitor lower leaf sheaths and nearby plants.",
                "Avoid excessive nitrogen and overly dense crop growth.",
                "Maintain appropriate field water management.",
            ],
            "prevention": [
                "Use locally recommended spacing and balanced fertilizer practices.",
                "Manage weeds and crop residues between seasons.",
                "Inspect the crop regularly, especially in humid conditions.",
            ],
            "pesticide_note": "A qualified agricultural professional should confirm the disease and advise on any locally registered option.",
        },
        "Healthy": {
            "title": "Rice - No Disease Pattern Detected",
            "summary": "The model classified this image as healthy. Continue monitoring the whole field.",
            "actions": [
                "Continue regular field scouting.",
                "Maintain balanced irrigation and crop nutrition.",
            ],
            "prevention": [
                "Use quality seed and locally recommended varieties.",
                "Keep field channels maintained and manage crop residues.",
            ],
            "pesticide_note": "No pesticide recommendation is made for a healthy prediction.",
        },
    },
}


# ---------------------------------------------------------
# GET CROP DISEASE RECOMMENDATION
# ---------------------------------------------------------

def get_recommendation(crop: str, prediction: str) -> dict:
    """Return crop-care guidance for a predicted disease."""

    crop_key = (crop or "").strip().lower()
    prediction_key = (prediction or "").strip()

    crop_data = RECOMMENDATIONS.get(crop_key, {})
    recommendation = crop_data.get(prediction_key)

    if recommendation:
        return recommendation

    return {
        "title": "General Crop Care Guidance",
        "summary": "The model result does not have a matched guidance entry yet.",
        "actions": [
            "Retake a clear photo in good natural light.",
            "Inspect the whole plant and nearby plants for symptoms.",
            "Ask a local agricultural extension professional to confirm the diagnosis.",
        ],
        "prevention": [
            "Use healthy planting material.",
            "Maintain balanced watering, nutrition and field hygiene.",
            "Monitor crops regularly.",
        ],
        "pesticide_note": (
            "No pesticide product or application instructions are provided "
            "by AgriGuard. Consult a qualified agricultural professional "
            "for any chemical-control decision."
        ),
    }
