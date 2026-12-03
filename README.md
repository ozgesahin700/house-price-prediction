House Price Prediction

About the Project:
This project is a machine learning-based house price prediction application. It estimates house prices based on user inputs such as location, square feet, number of bedrooms (BHK), and number of bathrooms.
The application uses a trained Linear Regression model and provides a simple web interface for users to make predictions.

Technologies Used
- Python:Main programming language
- Pandas & NumPy:Data processing and numerical operations
- Scikit-learn:Machine Learning and Linear Regression
- FastAPI:Backend API development
- Uvicorn:Running the FastAPI server
- HTML:Web page structure
- CSS:Interface design and styling
- JavaScript:Frontend interactions and API requests
- Pickle & JSON:Saving and loading the trained model and feature information

Project Structure
ev_fiyat_tahmini/
│
├── client/
│   ├── app.html
│   ├── app.css
│   ├── app.js
│   └── background.jpg
│
├── server/
│   ├── server.py
│   ├── util.py
│   ├── schema.py
│   └── artifacts/
│       ├── columns.json
│       └── banglore_home_prices_model.pickle
│
├── .gitignore
└── README.md


Features:
- Select a location from the available locations.
- Enter the house area in square feet.
- Select the number of bedrooms and bathrooms.
- Get an estimated house price using the trained machine learning model.
- View the prediction through a web interface.

How to Run
1. Clone the Repository
git clone YOUR_REPOSITORY_URL

2. Create and Activate a Virtual Environment
python -m venv venv

Windows:
venv\Scripts\activate

3. Install Dependencies
pip install fastapi uvicorn numpy scikit-learn pydantic

4. Start the Backend Server
Navigate to the server directory:
cd server
python server.py

The API will run at:
http://127.0.0.1:8899

5. Open the Frontend
Open `client/app.html` using the VS Code Live Server extension.

Machine Learning Model
The application uses a Linear Regression model trained on Bangalore house price data. The trained model and feature information are stored in the `artifacts` directory.

Purpose
The purpose of this project is to practice machine learning model development, backend API integration, and frontend development by building a functional house price prediction application.
