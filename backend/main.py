from fastapi import FastAPI
from pydantic import BaseModel
import joblib
import pandas as pd
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Allow your frontend to communicate with this backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Change this to your website domain in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load the model and scaler once when the server starts
model = joblib.load('rf_heart_model.pkl')
scaler = joblib.load('heart_scaler.pkl')


# Define the expected data structure from the frontend
class PatientData(BaseModel):
    age: int
    sex: int
    cp: int
    trestbps: int
    chol: int
    fbs: int
    restecg: int
    thalach: int
    exang: int
    oldpeak: float
    slope: int
    ca: int
    thal: int


@app.post("/predict")
async def predict_heart_disease(data: PatientData):
    # 1. Convert the incoming JSON data into a Pandas DataFrame
    input_df = pd.DataFrame([data.dict()])

    # 2. Scale the data using the imported scaler
    scaled_data = scaler.transform(input_df)

    # 3. Make the prediction
    prediction = model.predict(scaled_data)[0]
    probability = model.predict_proba(scaled_data)[0]

    # 4. Format the response
    if prediction == 1:
        result = "High Risk"
        confidence = float(probability[1])
    else:
        result = "Low Risk"
        confidence = float(probability[0])

    return {
        "prediction": result,
        "confidence": round(confidence * 100, 2)
    }
